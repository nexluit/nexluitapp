import SoftwareProduct from '../models/SoftwareProduct.js';
import Subscription from '../models/Subscription.js';
import env from '../config/env.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import slugify from '../utils/slugify.js';
import { ok, created } from '../utils/respond.js';
import seedProducts from '../seed/data/software.js';

const seedBySlug = Object.fromEntries(seedProducts.map((p) => [p.slug, p]));
const nonEmpty = (val) => (Array.isArray(val) ? val.length > 0 : Boolean(val));
const withSeedDefaults = (doc) => {
  const seed = seedBySlug[doc?.slug];
  if (!seed) return doc;
  const out = { ...doc };
  for (const key of ['problemStatement', 'solutionSummary', 'userRoles', 'integrations', 'supportOptions']) {
    if (!nonEmpty(out[key]) && nonEmpty(seed[key])) out[key] = seed[key];
  }
  return out;
};

const PLAN_ORDER = { basic: 0, advanced: 1, pro: 2 };
const sortPlans = (doc) => {
  if (doc?.plans) doc.plans = doc.plans.filter((p) => p.enabled !== false).sort((a, b) => PLAN_ORDER[a.key] - PLAN_ORDER[b.key]);
  return doc;
};

// GET /api/software/config - what the pricing UI needs to show totals correctly
export const getBillingConfig = (req, res) =>
  ok(res, { gstPercent: env.billing.gstPercent, onlinePayments: env.onlinePayments, currency: 'INR' });

// GET /api/software - published products with their plans (for the homepage and catalogue)
export const listProducts = asyncHandler(async (req, res) => {
  const items = await SoftwareProduct.find({ status: 'published' })
    .sort({ order: 1, name: 1 })
    .select('name slug tagline shortDescription icon demoUrl idealFor highlights plans deliveryDays order')
    .lean();
  ok(res, items.map(sortPlans));
});

// GET /api/software/:slug - full product page
export const getProduct = asyncHandler(async (req, res) => {
  const product = await SoftwareProduct.findOne({ slug: req.params.slug, status: 'published' }).select('-__v').lean();
  if (!product) throw ApiError.notFound('Software not found');
  ok(res, sortPlans(withSeedDefaults(product)));
});

// ---------- Admin ----------
export const adminListProducts = asyncHandler(async (req, res) => {
  const [items, counts] = await Promise.all([
    SoftwareProduct.find().sort({ order: 1, name: 1 }).lean(),
    Subscription.aggregate([{ $match: { status: 'active' } }, { $group: { _id: '$product', count: { $sum: 1 } } }]),
  ]);
  const active = Object.fromEntries(counts.map((c) => [String(c._id), c.count]));
  ok(res, items.map((p) => ({ ...p, activeSubscriptions: active[String(p._id)] || 0 })));
});

export const adminGetProduct = asyncHandler(async (req, res) => {
  const product = await SoftwareProduct.findById(req.params.id).lean();
  if (!product) throw ApiError.notFound('Software not found');
  ok(res, product);
});

const prepare = (body) => {
  const data = { ...body, slug: slugify(body.slug || body.name) };
  if (!data.slug) throw ApiError.badRequest('Please check the highlighted fields', { slug: 'A valid slug is required' });
  const keys = (data.plans || []).map((p) => p.key);
  if (new Set(keys).size !== keys.length) throw ApiError.badRequest('Each plan (Basic, Advanced, Pro) can appear only once');
  return data;
};

export const createProduct = asyncHandler(async (req, res) => {
  created(res, await SoftwareProduct.create(prepare(req.body)));
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await SoftwareProduct.findById(req.params.id);
  if (!product) throw ApiError.notFound('Software not found');
  product.set(prepare(req.body));
  await product.save();
  ok(res, product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const inUse = await Subscription.exists({ product: req.params.id });
  if (inUse) throw ApiError.conflict('This software has subscriptions. Set it to draft instead of deleting it.');
  const product = await SoftwareProduct.findByIdAndDelete(req.params.id);
  if (!product) throw ApiError.notFound('Software not found');
  ok(res, { message: 'Software deleted' });
});
