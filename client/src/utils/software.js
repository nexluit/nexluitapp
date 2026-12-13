// Shared helpers and copy for the software subscription pages.
import useFetch from '../hooks/useFetch.js';
import { getBillingConfig } from '../api/index.js';

export const CYCLES = { monthly: { label: 'Monthly', per: 'month', short: 'mo' }, yearly: { label: 'Yearly', per: 'year', short: 'yr' } };

const round2 = (n) => Math.round(n * 100) / 100;

// Mirrors server/utils/billing.js for display. The server recalculates everything at checkout.
export function priceFor(plan, cycle, gstPercent = 0) {
  if (!plan) return null;
  const recurring = cycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  const setupFee = plan.setupFee || 0;
  const recurringTax = round2((recurring * gstPercent) / 100);
  const setupTax = round2((setupFee * gstPercent) / 100);
  return {
    recurring, setupFee, gstPercent, recurringTax, setupTax,
    recurringTotal: round2(recurring + recurringTax),
    setupTotal: round2(setupFee + setupTax),
    firstPayment: round2(recurring + recurringTax + setupFee + setupTax),
    monthlyEquivalent: cycle === 'yearly' ? Math.round(plan.yearlyPrice / 12) : plan.monthlyPrice,
    yearlySaving: Math.max(0, plan.monthlyPrice * 12 - plan.yearlyPrice),
  };
}

// Largest yearly discount across plans, shown on the billing toggle ("Save up to 17%").
export const yearlySavingPercent = (plans = []) =>
  Math.max(0, ...plans.filter((p) => p.monthlyPrice > 0).map((p) => Math.round((1 - p.yearlyPrice / (p.monthlyPrice * 12)) * 100)));

export const formatRupees = (n, paise = false) =>
  typeof n === 'number'
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: paise && n % 1 ? 2 : 0, maximumFractionDigits: paise ? 2 : 0 }).format(n)
    : '';

export const useBillingConfig = () => {
  const { data } = useFetch(getBillingConfig, [], { cacheKey: 'billing-config' });
  return data || { gstPercent: 0, onlinePayments: false, currency: 'INR' };
};

export const subscribeUrl = (slug, plan, cycle) => `/software/${slug}/subscribe?plan=${plan}&cycle=${cycle}`;

// Loads Razorpay Checkout once, on demand (only when a visitor actually pays).
let razorpayPromise;
export const loadRazorpay = () =>
  (razorpayPromise ||= new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve(window.Razorpay);
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.async = true;
    s.onload = () => (window.Razorpay ? resolve(window.Razorpay) : reject(new Error('Payment window failed to load')));
    s.onerror = () => { razorpayPromise = undefined; reject(new Error('Could not load the payment window. Please check your connection and try again.')); };
    document.body.appendChild(s);
  }));

export const included = [
  { icon: 'Cloud', title: 'Secure cloud hosting', text: 'Fast servers, SSL and monitoring — no server to buy or manage.' },
  { icon: 'DatabaseBackup', title: 'Daily backups', text: 'Automatic backups so your business data is always safe.' },
  { icon: 'RefreshCw', title: 'Free updates', text: 'New features, security patches and improvements at no extra cost.' },
  { icon: 'Palette', title: 'Your brand & domain', text: 'Your logo, colours and domain — it looks and feels like your own.' },
  { icon: 'Headset', title: 'Training & support', text: 'Onboarding for your team and ongoing help by email and WhatsApp.' },
  { icon: 'KeyRound', title: 'You own your data', text: 'Export your data any time, including if you ever cancel.' },
];

// Copy depends on the live billing setup, so the site never promises a payment method that is not connected.
export const getSteps = ({ onlinePayments }) => [
  { title: 'Choose a plan', text: 'Compare Basic, Advanced and Pro. Not sure? Ask us for a free walkthrough.' },
  { title: 'Pay securely', text: onlinePayments ? 'Pay the setup fee and first month or year via UPI, card or net banking through Razorpay.' : 'Submit your order. We confirm the details and send a payment link for the setup fee and first month or year.' },
  { title: 'We set it up', text: 'Branding, domain, configuration and training — usually within a week.' },
  { title: 'Go live & grow', text: `${onlinePayments ? 'Your plan renews automatically.' : 'We send a payment link before each renewal.'} Upgrade any time or cancel before the next renewal.` },
];

export const getBillingFaqs = ({ onlinePayments, gstPercent }) => [
  { question: 'What is included in the first payment?', answer: 'The one-time setup fee plus your first month or year of the plan. After that, you pay only the plan price at the start of each billing cycle.' },
  { question: 'How do I pay?', answer: !onlinePayments ? 'No payment is taken on this website. After you submit your order, our team confirms the details with you and sends a payment link. We send a new link before each renewal.' : 'Payments are processed securely by Razorpay. You can set up UPI AutoPay or pay with a debit/credit card or e-mandate (net banking). Nexluit Services never sees or stores your card details.' },
  { question: 'Can I change or cancel my plan?', answer: 'Yes. Upgrade at any time, or cancel before the next renewal date and you will not be charged again. The setup fee and payments for a cycle that has already started are not refundable.' },
  { question: 'Do I get an invoice?', answer: `Yes. Add your company name and billing address with your order and we will include them on your invoice.${gstPercent > 0 ? ' Add your GSTIN to receive a GST invoice.' : ''}` },
  { question: 'Can I buy the source code instead?', answer: 'Yes. For a one-time white-label licence with source code, installation on your own server and custom development, choose the Enterprise option and our team will share a quotation.' },
  { question: 'Is there a free demo?', answer: 'Yes. Book a free demo and we will walk you through the software before you subscribe.' },
];

export const INDIAN_STATES = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir',
  'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
  'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];
