import crypto from 'crypto';
import mongoose from 'mongoose';
import { PLAN_KEYS, BILLING_CYCLES } from './SoftwareProduct.js';

// "requested" = recorded without online payment (team sends a payment link).
// The rest mirror Razorpay's subscription states so webhooks can be applied directly.
export const SUBSCRIPTION_STATUSES = ['requested', 'created', 'authenticated', 'active', 'pending', 'halted', 'paused', 'cancelled', 'completed', 'expired'];
export const DELIVERY_STATUSES = ['not_started', 'in_progress', 'live'];

const paymentSchema = new mongoose.Schema(
  { paymentId: String, amount: Number, status: String, method: String, at: { type: Date, default: Date.now } },
  { _id: false }
);
const noteSchema = new mongoose.Schema({ text: String, by: String, at: { type: Date, default: Date.now } }, { _id: false });
const eventSchema = new mongoose.Schema({ type: String, at: { type: Date, default: Date.now } }, { _id: false });

// Unambiguous characters only (no 0/O, 1/I), so references are easy to read out on a call.
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export const newReference = () =>
  `DSW-${Array.from(crypto.randomBytes(10), (b) => ALPHABET[b % ALPHABET.length]).join('')}`;

const subscriptionSchema = new mongoose.Schema(
  {
    reference: { type: String, required: true, unique: true, default: newReference },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'SoftwareProduct', required: true },
    productName: { type: String, required: true },
    productSlug: { type: String, required: true },
    planKey: { type: String, enum: PLAN_KEYS, required: true },
    planName: { type: String, required: true },
    billingCycle: { type: String, enum: BILLING_CYCLES, required: true },
    // Snapshot of the price at the time of purchase (rupees).
    amounts: {
      recurring: Number, setupFee: Number, gstPercent: Number,
      recurringTotal: Number, setupTotal: Number, firstPayment: Number,
    },
    customer: {
      name: { type: String, required: true, trim: true },
      email: { type: String, required: true, trim: true, lowercase: true },
      phone: { type: String, required: true, trim: true },
      company: { type: String, trim: true },
      gstin: { type: String, trim: true, uppercase: true },
      address: { type: String, trim: true },
      city: { type: String, trim: true },
      state: { type: String, trim: true },
      pincode: { type: String, trim: true },
    },
    preferredDomain: { type: String, trim: true },
    requirements: { type: String, trim: true },
    mode: { type: String, enum: ['online', 'manual'], required: true },
    status: { type: String, enum: SUBSCRIPTION_STATUSES, default: 'created' },
    deliveryStatus: { type: String, enum: DELIVERY_STATUSES, default: 'not_started' },
    instanceUrl: { type: String, trim: true },
    razorpay: { subscriptionId: String, planId: String, shortUrl: String },
    currentStart: Date,
    currentEnd: Date,
    paidCount: { type: Number, default: 0 },
    activatedAt: Date,
    cancelledAt: Date,
    payments: [paymentSchema],
    events: [eventSchema],
    notes: [noteSchema],
    termsAcceptedAt: { type: Date, required: true },
    sourcePage: { type: String, trim: true },
  },
  { timestamps: true }
);

subscriptionSchema.index({ 'razorpay.subscriptionId': 1 }, { unique: true, partialFilterExpression: { 'razorpay.subscriptionId': { $type: 'string' } } });
subscriptionSchema.index({ status: 1, createdAt: -1 });
subscriptionSchema.index({ 'customer.email': 1 });
subscriptionSchema.index({ product: 1, createdAt: -1 });

export default mongoose.model('Subscription', subscriptionSchema);
