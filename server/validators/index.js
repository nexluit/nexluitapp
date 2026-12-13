import { z } from 'zod';
import { lifecycleStages, pillarKeys } from '../config/pillars.js';

// Friendly wording for any field without its own message.
z.config({
  customError: (issue) => {
    if (issue.code === 'invalid_type' && issue.input === undefined) return 'This field is required';
    if (issue.code === 'invalid_value') return 'Please choose one of the listed options';
    return undefined; // keep Zod's own message
  },
});

const phone = z
  .string({ error: 'Phone number is required' })
  .trim()
  .regex(/^[+]?[\d\s-]{7,16}$/, 'Enter a valid phone number');
const email = z.string().trim().toLowerCase().email('Enter a valid email address');
const optionalEmail = z.union([email, z.literal('')]).optional();
const name = z.string({ error: 'Name is required' }).trim().min(2, 'Name is too short').max(80);
const honeypot = z.string().max(0, 'Spam detected').optional(); // hidden "website" field must stay empty

// ---------- Auth ----------
export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required'),
});
export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(10, 'Use at least 10 characters'),
});

// ---------- Public forms ----------
const enquiryQualification = {
  division: z.enum(['technology', 'compliance', 'general', '']).optional(),
  company: z.string().trim().max(120).optional(),
  projectType: z.string().trim().max(120).optional(),
  platformTarget: z.string().trim().max(80).optional(),
  timeline: z.string().trim().max(80).optional(),
  budgetRange: z.string().trim().max(80).optional(),
};

export const leadSchema = z.object({
  name,
  email: optionalEmail,
  phone,
  city: z.string().trim().max(60).optional(),
  service: z.string().trim().max(60).optional(), // service slug
  serviceName: z.string().trim().max(160).optional(),
  message: z.string().trim().max(2000).optional(),
  sourcePage: z.string().trim().max(300).optional(),
  ...enquiryQualification,
  website: honeypot,
});
export const contactSchema = z.object({
  name,
  email,
  phone,
  subject: z.string().trim().min(2, 'Subject is required').max(150),
  message: z.string().trim().min(5, 'Please write a short message').max(3000),
  website: honeypot,
});
export const consultationSchema = z.object({
  name,
  email: optionalEmail,
  phone,
  service: z.string().trim().max(60).optional(),
  serviceName: z.string().trim().max(160).optional(),
  preferredContact: z.enum(['phone', 'whatsapp', 'email', '']).optional(),
  message: z.string().trim().max(2000).optional(),
  sourcePage: z.string().trim().max(300).optional(),
  ...enquiryQualification,
  website: honeypot,
});
export const newsletterSchema = z.object({ email, website: honeypot });

// ---------- Admin ----------
export const enquiryUpdateSchema = z.object({
  status: z.enum(['new', 'contacted', 'in_progress', 'converted', 'closed']).optional(),
  note: z.string().trim().max(1000).optional(),
  isArchived: z.boolean().optional(),
});

const titled = z.object({ title: z.string().trim().min(1), description: z.string().trim().optional().default('') });
const str = z.string().trim();

export const categorySchema = z.object({
  name: str.min(2),
  slug: str.optional(),
  shortDescription: str.max(300).optional(),
  overview: str.optional(),
  icon: str.optional(),
  order: z.coerce.number().optional(),
  status: z.enum(['draft', 'published']).optional(),
  benefits: z.array(titled).optional(),
  process: z.array(titled).optional(),
  seo: z.object({ title: str.optional(), description: str.optional() }).optional(),
});

export const serviceSchema = z.object({
  name: str.min(2, 'Name is required'),
  slug: str.optional(),
  category: str.min(1, 'Category is required'),
  subcategory: str.optional(),
  pillar: z.enum(pillarKeys),
  lifecycleStage: z.enum(lifecycleStages).optional().or(z.literal('')),
  icon: str.optional(),
  shortDescription: str.max(300).optional(),
  heroSummary: str.optional(),
  highlights: z.array(str).optional(),
  overview: z.string().optional(),
  eligibility: z.array(str).optional(),
  requirements: z.array(str).optional(),
  benefits: z.array(titled).optional(),
  comparisonTable: z.object({ columns: z.array(str), rows: z.array(z.array(str)) }).optional(),
  documentGroups: z.array(z.object({ title: str, items: z.array(str) })).optional(),
  process: z.array(titled).optional(),
  deliverables: z.array(str).optional(),
  afterService: z.array(str).optional(),
  pitfalls: z.array(str).optional(),
  jurisdictions: z.array(str).optional(),
  pricing: z
    .object({
      show: z.boolean().optional(),
      startingFrom: z.coerce.number().optional().nullable(),
      plans: z.array(z.object({ name: str, price: z.coerce.number(), includes: z.array(str) })).optional(),
      govtFeeNote: str.optional(),
    })
    .optional(),
  timeline: z.object({ show: z.boolean().optional(), text: str.optional() }).optional(),
  keywords: z.array(str).optional(),
  relatedServices: z.array(str).optional(),
  popular: z.boolean().optional(),
  featured: z.boolean().optional(),
  showInMenu: z.boolean().optional(),
  menuOrder: z.coerce.number().optional(),
  status: z.enum(['draft', 'published']).optional(),
  contentReviewed: z.boolean().optional(),
  seo: z.object({ title: str.optional(), description: str.optional(), keywords: z.array(str).optional() }).optional(),
});

export const faqSchema = z.object({
  question: str.min(5),
  answer: str.min(2),
  scope: z.enum(['home', 'general', 'category', 'service']),
  category: str.optional().nullable(),
  service: str.optional().nullable(),
  order: z.coerce.number().optional(),
  status: z.enum(['draft', 'published']).optional(),
});

export const blogSchema = z.object({
  title: str.min(3),
  slug: str.optional(),
  excerpt: str.max(400).optional(),
  content: z.string().optional(),
  featuredImage: z.object({ url: str.optional(), alt: str.optional() }).optional(),
  category: str.optional(),
  tags: z.array(str).optional(),
  author: str.optional(),
  relatedServices: z.array(str).optional(),
  seo: z.object({ title: str.optional(), description: str.optional(), canonical: str.optional() }).optional(),
  status: z.enum(['draft', 'published']).optional(),
});

export const testimonialSchema = z.object({
  name: str.min(2),
  company: str.optional(),
  serviceName: str.optional(),
  text: str.min(10).max(1000),
  photo: str.optional(),
  rating: z.coerce.number().min(1).max(5).optional().nullable(),
  consentGiven: z.boolean().optional(),
  status: z.enum(['draft', 'published']).optional(),
  featured: z.boolean().optional(),
  order: z.coerce.number().optional(),
});

export const settingsSchema = z.object({
  siteName: str.optional(),
  tagline: str.optional(),
  contact: z
    .object({
      phone: str.optional(), email: str.optional(), whatsapp: str.optional(),
      addressIndia: str.optional(), hours: str.optional(),
    })
    .optional(),
  social: z
    .object({ facebook: str.optional(), instagram: str.optional(), linkedin: str.optional(), youtube: str.optional(), x: str.optional(), threads: str.optional() })
    .optional(),
  seoDefaults: z.object({ title: str.optional(), description: str.optional(), ogImage: str.optional() }).optional(),
});

// ---------- Software subscriptions ----------
const PLAN_KEYS = ['basic', 'advanced', 'pro'];
const price = z.coerce.number().min(0, 'Price cannot be negative').max(10000000);

export const softwareProductSchema = z.object({
  name: str.min(2, 'Name is required').max(120),
  slug: str.max(120).optional(),
  tagline: str.max(200).optional(),
  shortDescription: str.max(300).optional(),
  overview: str.max(5000).optional(),
  problemStatement: str.max(2000).optional(),
  solutionSummary: str.max(2000).optional(),
  icon: str.max(40).optional(),
  demoUrl: z.union([str.url('Enter a full URL starting with https://'), z.literal('')]).optional(),
  idealFor: z.array(str.max(120)).max(20).optional(),
  highlights: z.array(str.max(200)).max(20).optional(),
  modules: z.array(titled).max(40).optional(),
  userRoles: z.array(z.object({ role: str.min(1).max(80), summary: str.max(300).optional(), permissions: z.array(str.max(160)).max(15).optional() })).max(10).optional(),
  integrations: z.array(str.max(120)).max(25).optional(),
  screenshots: z.array(z.object({ url: str.min(1), title: str.max(120).optional(), caption: str.max(250).optional() })).max(12).optional(),
  supportOptions: z.array(titled).max(10).optional(),
  techStack: z.array(str.max(60)).max(20).optional(),
  plans: z.array(z.object({
    key: z.enum(PLAN_KEYS),
    name: str.min(1).max(40),
    tagline: str.max(160).optional(),
    monthlyPrice: price,
    yearlyPrice: price,
    setupFee: price.optional(),
    features: z.array(str.max(200)).max(40).optional(),
    highlighted: z.boolean().optional(),
    enabled: z.boolean().optional(),
  })).max(3).optional(),
  comparison: z.array(z.object({ feature: str.max(120), values: z.array(str.max(80)).max(3) })).max(60).optional(),
  faqs: z.array(z.object({ question: str.min(3).max(300), answer: str.min(1).max(2000) })).max(30).optional(),
  complianceNote: str.max(1000).optional(),
  deliveryDays: str.max(60).optional(),
  order: z.coerce.number().optional(),
  status: z.enum(['draft', 'published']).optional(),
  seo: z.object({ title: str.max(120).optional(), description: str.max(300).optional() }).optional(),
});

const optionalText = (max) => z.string().trim().max(max).optional().or(z.literal(''));
export const subscriptionCreateSchema = z.object({
  product: str.min(1).max(120),
  plan: z.enum(PLAN_KEYS, { error: 'Please choose a plan' }),
  cycle: z.enum(['monthly', 'yearly'], { error: 'Please choose monthly or yearly billing' }),
  name,
  email,
  phone,
  company: optionalText(120),
  gstin: z.union([
    z.string().trim().toUpperCase().regex(/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, 'Enter a valid 15-character GSTIN'),
    z.literal(''),
  ]).optional(),
  address: optionalText(300),
  city: optionalText(60),
  state: optionalText(60),
  pincode: z.union([z.string().trim().regex(/^\d{6}$/, 'Enter a 6-digit PIN code'), z.literal('')]).optional(),
  preferredDomain: optionalText(120),
  requirements: optionalText(2000),
  sourcePage: optionalText(300),
  acceptTerms: z.literal(true, { error: 'Please accept the subscription terms to continue' }),
  website: honeypot,
});

export const subscriptionVerifySchema = z.object({
  reference: str.min(5).max(40),
  razorpay_payment_id: str.min(5).max(60),
  razorpay_subscription_id: str.min(5).max(60),
  razorpay_signature: str.min(10).max(200),
});

export const subscriptionAdminUpdateSchema = z.object({
  deliveryStatus: z.enum(['not_started', 'in_progress', 'live']).optional(),
  instanceUrl: z.union([str.url('Enter a full URL'), z.literal('')]).optional(),
  note: str.max(1000).optional(),
  status: z.enum(['requested', 'active', 'pending', 'halted', 'paused', 'cancelled', 'completed', 'expired']).optional(),
});

// ---------- Visitor statistics ----------
const anonymousId = z.string().regex(/^[a-z0-9-]{16,40}$/i);
export const visitSchema = z.object({
  visitor: anonymousId,
  session: anonymousId,
  path: z.string().max(200).regex(/^\/(?!\/)[^?#\s]*$/),
  referrer: z.string().trim().max(200).regex(/^[a-z0-9.:_-]*$/i).optional(), // host only
  utmSource: z.string().trim().max(60).optional(),
  utmMedium: z.string().trim().max(60).optional(),
  campaign: z.string().trim().max(100).optional(),
  googleAd: z.boolean().optional(),
});
