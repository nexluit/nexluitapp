import mongoose from 'mongoose';

// Caches the Razorpay plan created for each product / tier / cycle / price, so a plan is created once
// and reused. A price change produces a new key, so a new Razorpay plan; old subscribers keep theirs.
const billingPlanSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    razorpayPlanId: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('BillingPlan', billingPlanSchema);
