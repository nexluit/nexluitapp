// Loads .env and validates required variables once, at startup.
import dotenv from 'dotenv';
dotenv.config();

const required = ['MONGODB_URI', 'JWT_SECRET'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  const message = `Missing required environment variables: ${missing.join(', ')}`;
  // On Vercel, throw so the request handler can return a clear 503 instead of crashing the function.
  if (process.env.VERCEL) throw new Error(message);
  console.error(message);
  console.error('Copy server/.env.example to server/.env and fill in the values.');
  process.exit(1);
}

// A guessable JWT_SECRET lets anyone forge an admin login, so the live site refuses to start with one.
const weakSecret = process.env.JWT_SECRET.length < 32 || /change-me|your-secret/i.test(process.env.JWT_SECRET);
if (weakSecret) {
  const message = 'JWT_SECRET is too short or still the example value. Generate one with: node -e "console.log(require(\'crypto\').randomBytes(48).toString(\'hex\'))"';
  if (process.env.VERCEL) throw new Error(message);
  console.error(message);
  if (process.env.NODE_ENV === 'production') process.exit(1);
}

// On Vercel the site and API are one project (same origin). When CLIENT_URL / SITE_URL are not
// set, fall back to the project's production domain that Vercel provides automatically.
const onVercel = Boolean(process.env.VERCEL);
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const defaultClient = onVercel
  ? `https://${vercelProd || process.env.VERCEL_URL}`
  : 'http://localhost:5173';

// Splits a comma-separated URL list. On Vercel, localhost entries (often copied from .env.example)
// are dropped so sitemap links and CORS fall back to the real production domain.
const urlList = (value) =>
  String(value || '')
    .split(',')
    .map((u) => u.trim().replace(/\/$/, ''))
    .filter(Boolean)
    .filter((u) => !(onVercel && /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(u)));
const clientUrls = urlList(process.env.CLIENT_URL).length ? urlList(process.env.CLIENT_URL) : urlList(process.env.SITE_URL);
const siteUrls = urlList(process.env.SITE_URL).length ? urlList(process.env.SITE_URL) : clientUrls;

const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production' || onVercel,
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
  clientUrls: clientUrls.length ? clientUrls : [defaultClient],
  siteUrl: siteUrls[0] || defaultClient,
  cookieSameSite: process.env.COOKIE_SAMESITE || 'lax',
  cookieDomain: process.env.COOKIE_DOMAIN || undefined,
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    notifyEmail: process.env.ENQUIRY_NOTIFY_EMAIL,
  },
  // Software subscriptions. Online payments switch on only when both Razorpay keys are set;
  // without them, subscription requests are recorded and the team sends a payment link manually.
  razorpay: {
    keyId: (process.env.RAZORPAY_KEY_ID || '').trim(),
    keySecret: (process.env.RAZORPAY_KEY_SECRET || '').trim(),
    webhookSecret: (process.env.RAZORPAY_WEBHOOK_SECRET || '').trim(),
  },
  billing: {
    // GST added on top of plan prices. Keep 0 unless the business is GST-registered.
    gstPercent: Math.min(28, Math.max(0, Number(process.env.BILLING_GST_PERCENT) || 0)),
    businessName: process.env.BILLING_BUSINESS_NAME || 'Nexluit Services',
  },
};

env.onlinePayments = Boolean(env.razorpay.keyId && env.razorpay.keySecret);

export default env;
