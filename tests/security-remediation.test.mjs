import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { MongoClient } from 'mongodb';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const windowsMongod = 'C:/Program Files/MongoDB/Server/8.2/bin/mongod.exe';
const mongod = process.env.MONGOD_BIN || (process.platform === 'win32' && existsSync(windowsMongod)
  ? windowsMongod : 'mongod');
const mongodAvailable = spawnSync(mongod, ['--version'], { stdio: 'ignore', windowsHide: true }).status === 0;

async function freePort() {
  const server = net.createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  await new Promise((resolve) => server.close(resolve));
  return port;
}

async function waitUntil(check, timeoutMs = 15000) {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    try { if (await check()) return; } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('Service did not become ready.');
}

async function stop(child) {
  if (child.exitCode !== null) return;
  const exited = new Promise((resolve) => child.once('exit', resolve));
  child.kill();
  await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 3000))]);
}

function spawnApp(uri, db, port, extra = {}) {
  return spawn(process.execPath, ['dist/server.js'], {
    cwd: repo,
    env: {
      ...process.env,
      NODE_ENV: 'production',
      MONGODB_URI: uri,
      MONGODB_DB: db,
      PORT: String(port),
      ADMIN_ACCESS_CODE: 'isolated-security-test-passcode',
      ACCESS_LOG_MODE: 'off',
      ...extra,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

async function fetchJson(url, options) {
  const response = await fetch(url, options);
  return { response, body: await response.json() };
}

test('production startup fails clearly without MONGODB_URI', async () => {
  const port = await freePort();
  const child = spawnApp('', 'unused', port);
  let stderr = '';
  child.stderr.on('data', (chunk) => { stderr += chunk; });
  await new Promise((resolve) => child.once('exit', resolve));
  assert.equal(child.exitCode, 1);
  assert.match(stderr, /MONGODB_URI is required/);
});

test('MongoDB persists leads, sessions and login throttling across restarts; migration is idempotent', {
  skip: !mongodAvailable ? 'Install mongod or set MONGOD_BIN to run MongoDB integration tests.' : false,
  timeout: 90000,
}, async () => {
  const dir = await fs.mkdtemp(path.join(repo, '.mongo-test-'));
  const dbPath = path.join(dir, 'db');
  await fs.mkdir(dbPath);
  const mongoPort = await freePort();
  const appPort = await freePort();
  const uri = `mongodb://127.0.0.1:${mongoPort}`;
  const dbName = `vertex_test_${process.pid}`;
  const database = new MongoClient(uri, { serverSelectionTimeoutMS: 1000 });
  const mongo = spawn(mongod, ['--dbpath', dbPath, '--port', String(mongoPort), '--bind_ip', '127.0.0.1', '--quiet'], {
    cwd: repo, stdio: 'ignore', windowsHide: true,
  });
  let app;
  try {
    await waitUntil(async () => {
      await database.connect();
      await database.db('admin').command({ ping: 1 });
      return true;
    });
    const base = `http://127.0.0.1:${appPort}`;
    app = spawnApp(uri, dbName, appPort);
    await waitUntil(async () => (await fetch(`${base}/health`)).status === 200);
    const health = await fetchJson(`${base}/api/health`);
    assert.equal(health.body.ok, true);

    const login = await fetchJson(`${base}/api/admin/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode: 'isolated-security-test-passcode' }),
    });
    assert.equal(login.response.status, 200);
    const token = login.body.token;
    const auth = { Authorization: `Bearer ${token}` };

    const contact = { name: 'Mongo Test', email: 'mongo@example.invalid', message: 'Persistent contact submission' };
    const rfp = { name: 'RFP Test', email: 'rfp@example.invalid', summary: 'Persistent project request summary' };
    const [contactResult, rfpResult] = await Promise.all([
      fetchJson(`${base}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(contact) }),
      fetchJson(`${base}/api/rfp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rfp) }),
    ]);
    assert.equal(contactResult.response.status, 201);
    assert.equal(rfpResult.response.status, 201);
    assert.equal((await fetchJson(`${base}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(contact) })).response.status, 409);

    let leads = await fetchJson(`${base}/api/admin/leads`, { headers: auth });
    assert.equal(leads.body.leads.length, 2);
    assert.equal(leads.body.leads.some((lead) => '_id' in lead), false);
    const patched = await fetchJson(`${base}/api/admin/leads/${contactResult.body.id}`, {
      method: 'PATCH', headers: { ...auth, 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'qualified', notes: 'Mongo update' }),
    });
    assert.equal(patched.response.status, 200);
    assert.equal(patched.body.lead.status, 'qualified');

    const documentBytes = Buffer.from('%PDF-1.4\nTest project brief\n%%EOF\n');
    const documentForm = new FormData();
    for (const [key, value] of Object.entries({
      name: 'Attachment Test', email: 'attachment@example.invalid', summary: 'Project brief with a document attached',
      services: JSON.stringify(['Web Application Development']), engagementModel: 'Dedicated Team',
    })) documentForm.append(key, value);
    documentForm.append('attachment', new Blob([documentBytes], { type: 'application/pdf' }), 'brief.pdf');
    const uploaded = await fetchJson(`${base}/api/rfp`, { method: 'POST', body: documentForm });
    assert.equal(uploaded.response.status, 201);
    const attachmentPath = `${base}/api/admin/leads/${uploaded.body.id}/attachment`;
    assert.equal((await fetch(attachmentPath)).status, 401);
    const viewed = await fetch(`${attachmentPath}?view=1`, { headers: auth });
    assert.equal(viewed.status, 200);
    assert.match(viewed.headers.get('content-disposition'), /^inline;/);
    assert.deepEqual(Buffer.from(await viewed.arrayBuffer()), documentBytes);
    const downloaded = await fetch(attachmentPath, { headers: auth });
    assert.equal(downloaded.status, 200);
    assert.match(downloaded.headers.get('content-disposition'), /^attachment;/);
    assert.deepEqual(Buffer.from(await downloaded.arrayBuffer()), documentBytes);
    leads = await fetchJson(`${base}/api/admin/leads`, { headers: auth });
    assert.equal(leads.body.leads.find((lead) => lead.id === uploaded.body.id).attachment.filename, 'brief.pdf');

    const oversizedForm = new FormData();
    oversizedForm.append('name', 'Oversized Test');
    oversizedForm.append('email', 'oversized@example.invalid');
    oversizedForm.append('summary', 'Project brief with oversized document');
    oversizedForm.append('attachment', new Blob([Buffer.alloc(50 * 1024 * 1024 + 1)], { type: 'application/pdf' }), 'oversized.pdf');
    const oversized = await fetchJson(`${base}/api/rfp`, { method: 'POST', body: oversizedForm });
    assert.equal(oversized.response.status, 413);
    assert.equal(await database.db(dbName).collection('leads').countDocuments({ email: 'oversized@example.invalid' }), 0);
    assert.equal(await database.db(dbName).collection('rfp_attachments.files').countDocuments({}), 1);

    await stop(app);
    app = spawnApp(uri, dbName, appPort);
    await waitUntil(async () => (await fetch(`${base}/health`)).status === 200);
    leads = await fetchJson(`${base}/api/admin/leads`, { headers: auth });
    assert.equal(leads.response.status, 200);
    assert.equal(leads.body.leads.find((lead) => lead.id === contactResult.body.id).notes, 'Mongo update');
    const persistedDocument = await fetch(`${base}/api/admin/leads/${uploaded.body.id}/attachment`, { headers: auth });
    assert.equal(persistedDocument.status, 200);
    assert.deepEqual(Buffer.from(await persistedDocument.arrayBuffer()), documentBytes);

    for (let i = 0; i < 5; i++) {
      await fetch(`${base}/api/admin/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: 'incorrect' }),
      });
    }
    await stop(app);
    app = spawnApp(uri, dbName, appPort);
    await waitUntil(async () => (await fetch(`${base}/health`)).status === 200);
    const throttled = await fetch(`${base}/api/admin/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode: 'isolated-security-test-passcode' }),
    });
    assert.equal(throttled.status, 429);

    const migrationFile = path.join(dir, 'legacy-leads.json');
    await fs.writeFile(migrationFile, JSON.stringify([{
      id: 'legacy-test-id', type: 'contact', name: 'Legacy', email: 'legacy@example.invalid',
      message: 'Imported record', status: 'new', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    }]));
    for (let i = 0; i < 2; i++) {
      const migration = spawn(process.execPath, ['scripts/migrate-leads.mjs', migrationFile], {
        cwd: repo, env: { ...process.env, MONGODB_URI: uri, MONGODB_DB: dbName }, stdio: 'ignore',
      });
      await new Promise((resolve) => migration.once('exit', resolve));
      assert.equal(migration.exitCode, 0);
      if (i === 0) await database.db(dbName).collection('leads').updateOne({ id: 'legacy-test-id' }, { $set: { status: 'qualified' } });
    }
    assert.equal(await database.db(dbName).collection('leads').countDocuments({ id: 'legacy-test-id' }), 1);
    assert.equal((await database.db(dbName).collection('leads').findOne({ id: 'legacy-test-id' })).status, 'qualified');
    const sessionIndexes = await database.db(dbName).collection('admin_sessions').listIndexes().toArray();
    const attemptIndexes = await database.db(dbName).collection('admin_login_attempts').listIndexes().toArray();
    assert.ok(sessionIndexes.some((index) => index.expireAfterSeconds === 0));
    assert.ok(attemptIndexes.some((index) => index.expireAfterSeconds === 0));
    const logout = await fetch(`${base}/api/admin/logout`, { method: 'POST', headers: auth });
    assert.equal(logout.status, 200);
    assert.equal((await fetch(`${base}/api/admin/leads`, { headers: auth })).status, 401);

    await stop(mongo);
    await waitUntil(async () => (await fetch(`${base}/health`)).status === 503, 15000);
  } finally {
    if (app) await stop(app);
    await database.close();
    await stop(mongo);
    const relative = path.relative(repo, dir);
    assert.ok(relative && !relative.startsWith('..') && !path.isAbsolute(relative));
    await fs.rm(dir, { recursive: true, force: true });
  }
});
