import SoftwareProduct from '../models/SoftwareProduct.js';
import Subscription from '../models/Subscription.js';
import env from '../config/env.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import logger from '../utils/logger.js';
import getPagination, { getSort, escapeRegex } from '../utils/paginate.js';
import { ok, created } from '../utils/respond.js';
import { quote } from '../utils/billing.js';
import * as rzp from '../services/razorpay.service.js';
import { notifySubscription, sendSubscriptionConfirmation } from '../services/email.service.js';

const RZP_STATUSES = ['created', 'authenticated', 'active', 'pending', 'halted', 'paused', 'cancelled', 'completed', 'expired'];
const fromUnix = (s) => (s ? new Date(s * 1000) : undefined);

/**
 * Applies a Razorpay subscription entity (from a webhook, a checkout verification or a manual sync)
 * to our record. Sends the "activated" emails once, the first time the subscription becomes active.
 */
async function applyRazorpayState(sub, entity, eventType, payment) {
  const wasActive = Boolean(sub.activatedAt);
  if (entity) {
    if (RZP_STATUSES.includes(entity.status)) sub.status = entity.status;
    if (entity.current_start) sub.currentStart = fromUnix(entity.current_start);
    if (entity.current_end) sub.currentEnd = fromUnix(entity.current_end);
    if (typeof entity.paid_count === 'number') sub.paidCount = entity.paid_count;
    if (entity.short_url) sub.razorpay.shortUrl = entity.short_url;
    if (entity.status === 'cancelled' && !sub.cancelledAt) sub.cancelledAt = fromUnix(entity.ended_at) || new Date();
  }
  if (payment?.id && !sub.payments.some((p) => p.paymentId === payment.id)) {
    sub.payments.push({ paymentId: payment.id, amount: (payment.amount || 0) / 100, status: payment.status, method: payment.method });
  }
  if (eventType) {
    sub.events.push({ type: eventType });
    if (sub.events.length > 50) sub.events = sub.events.slice(-50);
  }
  if (sub.status === 'active' && !wasActive) sub.activatedAt = new Date();
  await sub.save();

  if (sub.status === 'active' && !wasActive) {
    notifySubscription(sub, 'Subscription activated (paid)');
    sendSubscriptionConfirmation(sub, 'active');
  } else if (['halted', 'cancelled'].includes(sub.status) && eventType?.startsWith('subscription.')) {
    notifySubscription(sub, `Subscription ${sub.status}`);
  }
  return sub;
}

// Only what the customer's confirmation page needs (no personal details).
const publicView = (s) => ({
  reference: s.reference,
  productName: s.productName,
  productSlug: s.productSlug,
  planName: s.planName,
  billingCycle: s.billingCycle,
  amounts: s.amounts,
  mode: s.mode,
  status: s.status,
  currentEnd: s.currentEnd,
  manageUrl: s.razorpay?.shortUrl || undefined,
});

// POST /api/subscriptions - starts a subscription (online checkout or manual request)
export const createSubscription = asyncHandler(async (req, res) => {
  const { website, product: productSlug, plan: planKey, cycle, acceptTerms, ...details } = req.body; // website = honeypot
  const product = await SoftwareProduct.findOne({ slug: productSlug, status: 'published' }).lean();
  if (!product) throw ApiError.notFound('This software is no longer available.');
  const q = quote(product, planKey, cycle);

  const { preferredDomain, requirements, sourcePage, ...customer } = details;
  const sub = new Subscription({
    product: product._id,
    productName: product.name,
    productSlug: product.slug,
    planKey: q.planKey,
    planName: q.planName,
    billingCycle: cycle,
    amounts: q.amounts,
    customer,
    preferredDomain,
    requirements,
    sourcePage,
    termsAcceptedAt: new Date(),
    mode: env.onlinePayments ? 'online' : 'manual',
    status: env.onlinePayments ? 'created' : 'requested',
  });

  if (!env.onlinePayments) {
    await sub.save();
    notifySubscription(sub, 'New subscription request (send payment link)');
    sendSubscriptionConfirmation(sub, 'requested');
    return created(res, { mode: 'manual', ...publicView(sub) });
  }

  const planId = await rzp.getOrCreatePlan({
    productSlug: product.slug, productName: product.name, planKey: q.planKey, planName: q.planName, cycle, amount: q.amounts.recurringTotal,
  });
  const rs = await rzp.createSubscription({
    planId, cycle, setupTotal: q.amounts.setupTotal, reference: sub.reference,
    notes: { product: product.slug, plan: q.planKey, cycle, customer_email: customer.email },
  });
  sub.razorpay = { subscriptionId: rs.id, planId, shortUrl: rs.short_url };
  await sub.save();

  created(res, {
    mode: 'online',
    ...publicView(sub),
    checkout: {
      key: env.razorpay.keyId,
      subscription_id: rs.id,
      name: env.billing.businessName,
      description: `${product.name} – ${q.planName} (${cycle})`,
      prefill: { name: customer.name, email: customer.email, contact: customer.phone },
      notes: { reference: sub.reference },
    },
  });
});

// POST /api/subscriptions/verify - called by the browser after Razorpay Checkout succeeds
export const verifySubscription = asyncHandler(async (req, res) => {
  const { reference, razorpay_payment_id: paymentId, razorpay_subscription_id: subscriptionId, razorpay_signature: signature } = req.body;
  if (!env.onlinePayments) throw ApiError.badRequest('Online payments are not enabled.');
  const sub = await Subscription.findOne({ reference });
  if (!sub || sub.razorpay?.subscriptionId !== subscriptionId) throw ApiError.badRequest('Payment details do not match this order.');
  if (!rzp.verifyCheckoutSignature({ paymentId, subscriptionId, signature })) {
    logger.warn(`Invalid checkout signature for ${reference}`);
    throw ApiError.badRequest('We could not verify this payment. If money was debited, please contact us with your reference number.');
  }
  // Confirm the real state with Razorpay (also covers sites where webhooks are not set up yet).
  let entity;
  try { entity = await rzp.fetchSubscription(subscriptionId); } catch { entity = null; }
  if (!entity && sub.status === 'created') sub.status = 'authenticated';
  await applyRazorpayState(sub, entity, 'checkout.verified', { id: paymentId, status: 'authorized', amount: Math.round((sub.amounts?.firstPayment || 0) * 100) });
  ok(res, publicView(sub));
});

// GET /api/subscriptions/status/:reference - confirmation page
export const getSubscriptionStatus = asyncHandler(async (req, res) => {
  const sub = await Subscription.findOne({ reference: String(req.params.reference).toUpperCase() }).lean();
  if (!sub) throw ApiError.notFound('We could not find an order with this reference.');
  ok(res, publicView(sub));
});

// POST /api/payments/webhook/razorpay - Razorpay server-to-server events
export const razorpayWebhook = asyncHandler(async (req, res) => {
  if (!rzp.verifyWebhookSignature(req.rawBody, req.headers['x-razorpay-signature'])) {
    logger.warn('Rejected Razorpay webhook with an invalid signature');
    return res.status(400).json({ success: false, message: 'Invalid signature' });
  }
  const { event, payload } = req.body || {};
  const entity = payload?.subscription?.entity;
  if (!event?.startsWith('subscription.') || !entity?.id) return ok(res, { ignored: true });

  const sub = await Subscription.findOne({ 'razorpay.subscriptionId': entity.id });
  if (!sub) {
    logger.warn(`Webhook ${event} for unknown subscription ${entity.id}`);
    return ok(res, { ignored: true }); // 200 so Razorpay does not keep retrying
  }
  await applyRazorpayState(sub, entity, event, payload?.payment?.entity);
  ok(res, { received: true });
});

// ---------- Admin ----------
const buildFilter = (q) => {
  const filter = {};
  if (q.status) filter.status = String(q.status);
  if (q.product) filter.productSlug = String(q.product);
  if (q.delivery) filter.deliveryStatus = String(q.delivery);
  if (q.q) {
    const rx = new RegExp(escapeRegex(String(q.q)), 'i');
    filter.$or = [{ reference: rx }, { 'customer.name': rx }, { 'customer.email': rx }, { 'customer.phone': rx }, { 'customer.company': rx }];
  }
  return filter;
};

export const adminListSubscriptions = asyncHandler(async (req, res) => {
  const { skip, limit, meta } = getPagination(req.query, 20, 100);
  const filter = buildFilter(req.query);
  const sort = getSort(req.query.sort, ['createdAt', 'status', 'currentEnd'], '-createdAt');
  const [items, total] = await Promise.all([
    Subscription.find(filter).sort(sort).skip(skip).limit(limit).select('-events -payments -notes').lean(),
    Subscription.countDocuments(filter),
  ]);
  ok(res, items, meta(total));
});

export const adminGetSubscription = asyncHandler(async (req, res) => {
  const sub = await Subscription.findById(req.params.id).lean();
  if (!sub) throw ApiError.notFound('Subscription not found');
  ok(res, sub);
});

// PATCH /api/admin/subscriptions/:id { deliveryStatus?, instanceUrl?, note?, status? (manual orders only) }
export const adminUpdateSubscription = asyncHandler(async (req, res) => {
  const sub = await Subscription.findById(req.params.id);
  if (!sub) throw ApiError.notFound('Subscription not found');
  const { deliveryStatus, instanceUrl, note, status } = req.body;
  if (deliveryStatus) sub.deliveryStatus = deliveryStatus;
  if (instanceUrl !== undefined) sub.instanceUrl = instanceUrl;
  if (note) sub.notes.push({ text: note, by: req.admin.name });
  if (status && status !== sub.status) {
    // Online subscriptions follow Razorpay; their status changes only through webhooks, sync or cancel.
    if (sub.mode !== 'manual') throw ApiError.badRequest('The status of an online subscription is updated by Razorpay. Use Sync or Cancel instead.');
    sub.status = status;
    if (status === 'active' && !sub.activatedAt) sub.activatedAt = new Date();
    if (status === 'cancelled' && !sub.cancelledAt) sub.cancelledAt = new Date();
    sub.events.push({ type: `admin.status.${status}` });
  }
  await sub.save();
  ok(res, sub);
});

export const adminSyncSubscription = asyncHandler(async (req, res) => {
  const sub = await Subscription.findById(req.params.id);
  if (!sub) throw ApiError.notFound('Subscription not found');
  if (!sub.razorpay?.subscriptionId || !env.onlinePayments) throw ApiError.badRequest('This subscription is not linked to Razorpay.');
  const entity = await rzp.fetchSubscription(sub.razorpay.subscriptionId);
  ok(res, await applyRazorpayState(sub, entity, 'admin.sync'));
});

// POST /api/admin/subscriptions/:id/cancel { atCycleEnd }
export const adminCancelSubscription = asyncHandler(async (req, res) => {
  const sub = await Subscription.findById(req.params.id);
  if (!sub) throw ApiError.notFound('Subscription not found');
  if (['cancelled', 'completed', 'expired'].includes(sub.status)) throw ApiError.badRequest('This subscription has already ended.');
  const atCycleEnd = req.body?.atCycleEnd === true;
  if (sub.mode === 'online' && sub.razorpay?.subscriptionId) {
    if (!env.onlinePayments) throw ApiError.badRequest('Razorpay keys are not configured.');
    const entity = await rzp.cancelSubscription(sub.razorpay.subscriptionId, atCycleEnd);
    sub.notes.push({ text: atCycleEnd ? 'Cancellation scheduled at the end of the current billing cycle.' : 'Cancelled immediately.', by: req.admin.name });
    return ok(res, await applyRazorpayState(sub, entity, 'admin.cancel'));
  }
  sub.status = 'cancelled';
  sub.cancelledAt = new Date();
  sub.events.push({ type: 'admin.cancel' });
  sub.notes.push({ text: 'Cancelled.', by: req.admin.name });
  await sub.save();
  ok(res, sub);
});

// GET /api/admin/subscriptions/export -> CSV
export const adminExportSubscriptions = asyncHandler(async (req, res) => {
  const items = await Subscription.find(buildFilter(req.query)).sort('-createdAt').limit(5000).lean();
  const cols = [
    ['createdAt', (s) => new Date(s.createdAt).toISOString()], ['reference', (s) => s.reference], ['product', (s) => s.productName],
    ['plan', (s) => s.planName], ['cycle', (s) => s.billingCycle], ['status', (s) => s.status], ['delivery', (s) => s.deliveryStatus],
    ['mode', (s) => s.mode], ['firstPayment', (s) => s.amounts?.firstPayment], ['recurringTotal', (s) => s.amounts?.recurringTotal],
    ['paidCount', (s) => s.paidCount], ['currentEnd', (s) => (s.currentEnd ? new Date(s.currentEnd).toISOString().slice(0, 10) : '')],
    ['name', (s) => s.customer?.name], ['company', (s) => s.customer?.company], ['phone', (s) => s.customer?.phone],
    ['email', (s) => s.customer?.email], ['gstin', (s) => s.customer?.gstin], ['state', (s) => s.customer?.state],
  ];
  // Prefixing formula-like cells stops spreadsheet apps from executing customer-entered text.
  const esc = (v) => { let t = String(v ?? '').replace(/\r?\n/g, ' '); if (/^[=+\-@]/.test(t)) t = `'${t}`; return `"${t.replace(/"/g, '""')}"`; };
  const csv = [cols.map((c) => c[0]).join(','), ...items.map((s) => cols.map(([, get]) => esc(get(s))).join(','))].join('\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="nexluit-subscriptions.csv"');
  res.send(csv);
});
