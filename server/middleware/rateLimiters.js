import rateLimit from 'express-rate-limit';
import RateLimit from '../models/RateLimit.js';

// The visitor's real IP. On Vercel the site proxies /api to the API project, so req.ip can be the
// proxy's address (every visitor would share one limit). Vercel's edge overwrites these headers on
// incoming requests, so the first entry is the real client and cannot be spoofed there.
export const clientIp = (req) => {
  if (process.env.VERCEL) {
    const fwd = req.headers['x-vercel-forwarded-for'] || req.headers['x-real-ip'] || req.headers['x-forwarded-for'];
    const first = String(fwd || '').split(',')[0].trim();
    if (first) return first;
  }
  return req.ip;
};

// Vercel runs several copies of the server, each with its own memory. The limits that protect logins and
// forms are therefore counted in MongoDB, so every copy sees the same numbers.
const sharedStore = (name) => {
  let windowMs;
  const id = (key) => `${name}:${key}`;
  return {
    prefix: name,
    init: (options) => { windowMs = options.windowMs; },
    async increment(key) {
      const now = new Date();
      const live = { $gt: ['$resetAt', now] };
      const count = () => RateLimit.findOneAndUpdate(
        { _id: id(key) },
        [{ $set: { hits: { $cond: [live, { $add: ['$hits', 1] }, 1] }, resetAt: { $cond: [live, '$resetAt', new Date(now.getTime() + windowMs)] } } }],
        { upsert: true, returnDocument: 'after', updatePipeline: true, lean: true }
      );
      // Two first requests at the same moment can both try to insert; the second attempt then updates.
      const doc = await count().catch((err) => { if (err.code === 11000) return count(); throw err; });
      return { totalHits: doc.hits, resetTime: doc.resetAt };
    },
    decrement: (key) => RateLimit.updateOne({ _id: id(key), hits: { $gt: 0 } }, { $inc: { hits: -1 } }).then(() => {}),
    resetKey: (key) => RateLimit.deleteOne({ _id: id(key) }).then(() => {}),
  };
};
const shared = (name) => ({ store: sharedStore(name), passOnStoreError: true });

const make = (windowMs, limit, message, options = {}) =>
  rateLimit({
    windowMs, limit, standardHeaders: 'draft-7', legacyHeaders: false,
    keyGenerator: clientIp,
    message: { success: false, message },
    ...options,
  });

export const globalLimiter = make(15 * 60 * 1000, 600, 'Too many requests. Please slow down.');
export const loginLimiter = make(15 * 60 * 1000, 5, 'Too many login attempts. Try again in 15 minutes.', shared('login'));
export const formLimiter = make(60 * 60 * 1000, 10, 'Too many submissions. Please try again later.', shared('form'));
export const newsletterLimiter = make(60 * 60 * 1000, 5, 'Too many attempts. Please try again later.', shared('newsletter'));
export const searchLimiter = make(60 * 1000, 60, 'Too many searches. Please wait a moment.');
export const checkoutLimiter = make(60 * 60 * 1000, 20, 'Too many checkout attempts. Please try again later or contact us.', shared('checkout'));
export const visitLimiter = make(60 * 1000, 120, 'Too many requests.');
