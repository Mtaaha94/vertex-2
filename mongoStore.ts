import crypto from 'node:crypto';
import { GridFSBucket, MongoClient, ObjectId, type Collection } from 'mongodb';
import type { LeadRecord } from './server.ts';

interface AdminSession {
  tokenHash: string;
  expiresAt: Date;
}

interface LoginAttempt {
  ip: string;
  firstAttemptAt: Date;
  failures: number;
  blockedUntil: Date;
  expiresAt: Date;
}

let client: MongoClient | undefined;
let leads: Collection<LeadRecord>;
let sessions: Collection<AdminSession>;
let attempts: Collection<LoginAttempt>;
let attachmentBucket: GridFSBucket;

export async function connectMongo(): Promise<void> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) throw new Error('MONGODB_URI is required. Set it in the environment or .env file.');
  const connection = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
  try {
    await connection.connect();
    const db = connection.db(process.env.MONGODB_DB?.trim() || 'vertex');
    await db.command({ ping: 1 });
    leads = db.collection<LeadRecord>('leads');
    sessions = db.collection<AdminSession>('admin_sessions');
    attempts = db.collection<LoginAttempt>('admin_login_attempts');
    attachmentBucket = new GridFSBucket(db, { bucketName: 'rfp_attachments' });
    await Promise.all([
      leads.createIndex({ id: 1 }, { unique: true }),
      sessions.createIndex({ tokenHash: 1 }, { unique: true }),
      sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      attempts.createIndex({ ip: 1 }, { unique: true }),
      attempts.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    ]);
    client = connection;
  } catch (error) {
    await connection.close();
    throw error;
  }
}

export async function closeMongo(): Promise<void> {
  await client?.close();
  client = undefined;
}

export async function isMongoHealthy(): Promise<boolean> {
  if (!client) return false;
  try {
    await client.db(process.env.MONGODB_DB?.trim() || 'vertex').command({ ping: 1 }, { timeoutMS: 2000 });
    return true;
  } catch {
    return false;
  }
}

export function leadsCollection(): Collection<LeadRecord> {
  if (!client) throw new Error('MongoDB is not connected.');
  return leads;
}

export async function readLeads(): Promise<LeadRecord[]> {
  return leadsCollection().find({}, { projection: { _id: 0 } }).sort({ createdAt: -1, id: -1 }).toArray();
}

export async function readLead(id: string): Promise<LeadRecord | null> {
  return leadsCollection().findOne({ id }, { projection: { _id: 0 } });
}

export function rfpAttachmentBucket(): GridFSBucket {
  if (!client) throw new Error('MongoDB is not connected.');
  return attachmentBucket;
}

export async function deleteRfpAttachment(id: string): Promise<void> {
  await rfpAttachmentBucket().delete(new ObjectId(id));
}

export async function insertLead(record: LeadRecord): Promise<boolean> {
  const cutoff = new Date(Date.now() - 30_000).toISOString();
  const recent = await leadsCollection().find({
    type: record.type,
    email: record.email,
    createdAt: { $gte: cutoff },
  }, { projection: { name: 1, message: 1 } }).toArray();
  if (recent.some((item) => item.name.trim().toLowerCase() === record.name.toLowerCase()
    && item.message.trim().toLowerCase() === record.message.toLowerCase())) return false;
  await leadsCollection().insertOne(record);
  return true;
}

export async function updateLead(id: string, changes: Partial<Pick<LeadRecord, 'status' | 'notes'>>): Promise<LeadRecord | null> {
  return leadsCollection().findOneAndUpdate(
    { id },
    { $set: { ...changes, updatedAt: new Date().toISOString() } },
    { returnDocument: 'after', projection: { _id: 0 } }
  );
}

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export async function createSession(token: string, ttlMs: number): Promise<void> {
  await sessions.insertOne({ tokenHash: hashToken(token), expiresAt: new Date(Date.now() + ttlMs) });
}

export async function hasSession(token: string): Promise<boolean> {
  return !!(await sessions.findOne({ tokenHash: hashToken(token), expiresAt: { $gt: new Date() } }, { projection: { _id: 1 } }));
}

export async function deleteSession(token: string): Promise<void> {
  await sessions.deleteOne({ tokenHash: hashToken(token) });
}

export async function getLoginAttempt(ip: string): Promise<LoginAttempt | null> {
  const now = new Date();
  await attempts.deleteOne({ ip, expiresAt: { $lte: now } });
  return attempts.findOne({ ip, expiresAt: { $gt: now } });
}

export async function recordFailedLogin(ip: string, windowMs: number, maxAttempts: number, cooldownMs: number): Promise<LoginAttempt> {
  const now = new Date();
  await attempts.deleteOne({ ip, expiresAt: { $lte: now } });
  const updated = await attempts.findOneAndUpdate(
    { ip },
    {
      $setOnInsert: { firstAttemptAt: now, blockedUntil: new Date(0), expiresAt: new Date(now.getTime() + windowMs) },
      $inc: { failures: 1 },
    },
    { upsert: true, returnDocument: 'after' }
  );
  if (!updated) throw new Error('Unable to record login attempt.');
  if (updated.failures >= maxAttempts) {
    const blockedUntil = new Date(now.getTime() + cooldownMs);
    await attempts.updateOne({ ip }, { $set: { blockedUntil, expiresAt: blockedUntil } });
    return { ...updated, blockedUntil, expiresAt: blockedUntil };
  }
  return updated;
}

export async function clearLoginAttempt(ip: string): Promise<void> {
  await attempts.deleteOne({ ip });
}
