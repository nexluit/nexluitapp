/**
 * Adds the starter software products (MLM, Solar Vendor Management, Multivendor E-commerce, E-learning).
 *
 * Usage (from the server folder):
 *   npm run seed:software
 *
 * Safe to run more than once: products that already exist (same slug) are left exactly as they are,
 * so prices and features edited in Admin > Software are never overwritten. Nothing else is touched.
 */
import mongoose from 'mongoose';
import env from '../config/env.js';
import SoftwareProduct from '../models/SoftwareProduct.js';
import products from './data/software.js';

async function run() {
  await mongoose.connect(env.mongoUri);
  let added = 0;
  for (const p of products) {
    const res = await SoftwareProduct.updateOne({ slug: p.slug }, { $setOnInsert: { ...p, status: 'published' } }, { upsert: true });
    if (res.upsertedCount) { added += 1; console.log(`Added: ${p.name}`); } else console.log(`Exists, unchanged: ${p.name}`);
  }
  console.log(`Done. ${added} new product(s).`);
  await mongoose.disconnect();
}

run().catch(async (err) => {
  console.error('Software seed failed:', err);
  await mongoose.disconnect();
  process.exit(1);
});
