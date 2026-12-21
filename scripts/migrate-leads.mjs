import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { connectMongo, closeMongo, leadsCollection } from '../dist/mongoStore.js';

const source = path.resolve(process.argv[2] || 'data/leads.json');

try {
  const records = JSON.parse(await readFile(source, 'utf8'));
  if (!Array.isArray(records) || records.some((record) =>
    !record || typeof record !== 'object' ||
    typeof record.id !== 'string' || !record.id ||
    !['contact', 'rfp'].includes(record.type)
  )) {
    throw new Error('Migration source must be an array of lead/RFP records with IDs.');
  }

  await connectMongo();
  let inserted = 0;
  for (let offset = 0; offset < records.length; offset += 500) {
    const batch = records.slice(offset, offset + 500);
    const result = await leadsCollection().bulkWrite(batch.map((record) => ({
      updateOne: {
        filter: { id: record.id },
        update: { $setOnInsert: record },
        upsert: true,
      },
    })), { ordered: true });
    inserted += result.upsertedCount;
  }
  console.log(`Migration complete: ${inserted} inserted, ${records.length - inserted} already present.`);
} catch (error) {
  const message = error instanceof Error ? error.message : '';
  console.error(message.startsWith('MONGODB_URI is required.') || message.startsWith('Migration source')
    ? message
    : 'Lead migration failed. Check the source file and MongoDB connection.');
  process.exitCode = 1;
} finally {
  await closeMongo();
}
