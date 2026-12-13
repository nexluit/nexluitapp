// Minimal Razorpay client (REST over fetch, no SDK) for recurring subscriptions.
// Docs: https://razorpay.com/docs/api/payments/subscriptions/
import crypto from 'crypto';
import env from '../config/env.js';
import ApiError from '../utils/ApiError.js';
import logger from '../utils/logger.js';
import BillingPlan from '../models/BillingPlan.js';

const BASE = 'https://api.razorpay.com/v1';

const gatewayError = (message = 'The payment gateway could not be reached. Please try again in a moment, or contact us to pay by link.') => {
  const err = new ApiError(502, message);
  err.expose = true;
  return err;
};

async function call(method, path, body) {
  const auth = Buffer.from(`${env.razorpay.keyId}:${env.razorpay.keySecret}`).toString('base64');
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15000),
    });
  } catch (err) {
    logger.warn(`Razorpay ${method} ${path} failed:`, err.message);
    throw gatewayError();
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    logger.warn(`Razorpay ${method} ${path} -> ${res.status}:`, data?.error?.description || 'no description');
    throw gatewayError();
  }
  return data;
}

export const toPaise = (rupees) => Math.round(Number(rupees) * 100);

// Returns the Razorpay plan id for this product tier and price, creating the plan on first use.
export async function getOrCreatePlan({ productSlug, productName, planKey, planName, cycle, amount }) {
  const paise = toPaise(amount);
  const key = `${productSlug}:${planKey}:${cycle}:${paise}`;
  const existing = await BillingPlan.findOne({ key }).lean();
  if (existing) return existing.razorpayPlanId;

  const plan = await call('POST', '/plans', {
    period: cycle,
    interval: 1,
    item: { name: `${productName} – ${planName} (${cycle})`.slice(0, 120), amount: paise, currency: 'INR', description: `${productName} ${planName} plan` },
    notes: { product: productSlug, plan: planKey, cycle },
  });
  // If two checkouts raced, keep whichever plan was saved first (the other stays unused in Razorpay).
  const saved = await BillingPlan.findOneAndUpdate(
    { key }, { $setOnInsert: { key, razorpayPlanId: plan.id } }, { upsert: true, returnDocument: 'after' }
  ).lean();
  return saved.razorpayPlanId;
}

// Creates a recurring subscription. The one-time setup fee is charged with the first payment (addon).
export async function createSubscription({ planId, cycle, setupTotal, reference, notes }) {
  return call('POST', '/subscriptions', {
    plan_id: planId,
    total_count: cycle === 'yearly' ? 10 : 120, // renews for up to 10 years unless cancelled
    quantity: 1,
    customer_notify: 1,
    ...(setupTotal > 0 ? { addons: [{ item: { name: 'One-time setup fee', amount: toPaise(setupTotal), currency: 'INR' } }] } : {}),
    notes: { reference, ...notes },
  });
}

export const fetchSubscription = (id) => call('GET', `/subscriptions/${encodeURIComponent(id)}`);

export const cancelSubscription = (id, atCycleEnd) =>
  call('POST', `/subscriptions/${encodeURIComponent(id)}/cancel`, { cancel_at_cycle_end: atCycleEnd ? 1 : 0 });

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

// Checkout success: signature = HMAC_SHA256(payment_id + "|" + subscription_id, key_secret)
export const verifyCheckoutSignature = ({ paymentId, subscriptionId, signature }) =>
  safeEqual(crypto.createHmac('sha256', env.razorpay.keySecret).update(`${paymentId}|${subscriptionId}`).digest('hex'), signature);

// Webhooks: signature = HMAC_SHA256(raw request body, webhook_secret)
export const verifyWebhookSignature = (rawBody, signature) =>
  Boolean(env.razorpay.webhookSecret && rawBody && signature) &&
  safeEqual(crypto.createHmac('sha256', env.razorpay.webhookSecret).update(rawBody).digest('hex'), signature);
