import mongoose from 'mongoose';

export const PLAN_KEYS = ['basic', 'advanced', 'pro'];
export const BILLING_CYCLES = ['monthly', 'yearly'];

// One subscription tier. Prices are in rupees, before GST (GST is added at checkout when configured).
const planSchema = new mongoose.Schema(
  {
    key: { type: String, enum: PLAN_KEYS, required: true },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, trim: true },
    monthlyPrice: { type: Number, required: true, min: 0 },
    yearlyPrice: { type: Number, required: true, min: 0 },
    setupFee: { type: Number, default: 0, min: 0 },
    features: [{ type: String, trim: true }],
    highlighted: { type: Boolean, default: false },
    enabled: { type: Boolean, default: true },
  },
  { _id: false }
);

const titled = new mongoose.Schema({ title: String, description: String }, { _id: false });
const faq = new mongoose.Schema({ question: String, answer: String }, { _id: false });
const userRole = new mongoose.Schema({ role: String, summary: String, permissions: [String] }, { _id: false });
const screenshot = new mongoose.Schema({ url: String, title: String, caption: String }, { _id: false });

// A ready-made software product sold on subscription (MLM, solar vendor management, e-commerce, e-learning...).
const softwareProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, trim: true },
    shortDescription: { type: String, trim: true, maxlength: 300 },
    overview: { type: String, trim: true },
    problemStatement: { type: String, trim: true },
    solutionSummary: { type: String, trim: true },
    icon: { type: String, default: 'LayoutDashboard' },
    demoUrl: { type: String, trim: true },
    idealFor: [{ type: String, trim: true }],
    highlights: [{ type: String, trim: true }],
    modules: [titled],
    userRoles: [userRole],
    integrations: [{ type: String, trim: true }],
    screenshots: [screenshot],
    supportOptions: [titled],
    techStack: [{ type: String, trim: true }],
    plans: { type: [planSchema], default: [] },
    // Comparison table: one row per feature, values in plan order (Basic, Advanced, Pro).
    comparison: [{ feature: String, values: [String], _id: false }],
    faqs: [faq],
    complianceNote: { type: String, trim: true },
    deliveryDays: { type: String, trim: true, default: '3–7 working days' },
    order: { type: Number, default: 0 },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    seo: { title: String, description: String },
  },
  { timestamps: true }
);

softwareProductSchema.index({ status: 1, order: 1 });

export default mongoose.model('SoftwareProduct', softwareProductSchema);
