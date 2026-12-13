/**
 * Adds services that are in the catalogue (seed/data/services.js) but not yet in the database.
 *
 * Usage (from the project folder):
 *   npm run seed:services
 *
 * Safe to run at any time: services that already exist are left exactly as they are, so edits made in the
 * admin panel are never overwritten. A service deleted in the admin panel comes back; set it to Draft instead.
 */
import mongoose from 'mongoose';
import env from '../config/env.js';
import ServiceCategory from '../models/ServiceCategory.js';
import Service from '../models/Service.js';
import FAQ from '../models/FAQ.js';
import catalogue from './data/services.js';
import { buildService } from './data/buildService.js';

async function run() {
  await mongoose.connect(env.mongoUri);
  const catBySlug = Object.fromEntries((await ServiceCategory.find()).map((c) => [c.slug, c]));
  const existing = new Set((await Service.find().select('slug').lean()).map((s) => s.slug));
  const added = [];
  let order = 0;

  for (const block of catalogue) {
    const category = catBySlug[block.category];
    for (const entry of block.services) {
      order += 1;
      if (existing.has(entry[1])) continue;
      if (!category) { console.warn(`Skipped ${entry[0]}: category ${block.category} is not in the database. Run npm run seed on an empty database first.`); continue; }
      const { doc, faqs, related } = buildService(block, category, entry, order);
      const service = await Service.create(doc);
      await FAQ.insertMany(faqs.map(([question, answer], i) => ({ question, answer, scope: 'service', service: service._id, order: i, status: 'published' })));
      added.push({ service, related });
      console.log(`Added: ${doc.name}`);
    }
  }
  for (const { service, related } of added) {
    const docs = await Service.find({ slug: { $in: related } }).select('slug').lean();
    service.relatedServices = related.map((r) => docs.find((d) => d.slug === r)?._id).filter(Boolean).slice(0, 6);
    await service.save();
  }
  console.log(`Done. ${added.length} new service(s); ${existing.size} existing left unchanged.`);
  await mongoose.disconnect();
}

run().catch(async (err) => {
  console.error('Adding services failed:', err);
  await mongoose.disconnect();
  process.exit(1);
});
