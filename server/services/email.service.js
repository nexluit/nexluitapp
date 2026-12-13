import nodemailer from 'nodemailer';
import env from '../config/env.js';
import logger from '../utils/logger.js';

let transporter = null;
if (env.smtp.host && env.smtp.user && env.smtp.pass) {
  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: { user: env.smtp.user, pass: env.smtp.pass },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000, // give up well before the function's time limit
  });
}

// Sends a short alert to Nexluit Services for every new enquiry. Silently skipped when SMTP is not configured.
export async function notifyNewEnquiry(enquiry) {
  if (!transporter || !env.smtp.notifyEmail) return;
  const label = { lead: 'Service lead', contact: 'Contact message', consultation: 'Consultation request' }[enquiry.type];
  try {
    await transporter.sendMail({
      from: env.smtp.user,
      to: env.smtp.notifyEmail,
      subject: `New ${label}: ${enquiry.name}${enquiry.serviceName ? ` – ${enquiry.serviceName}` : ''}`,
      text: [
        `Type: ${label}`,
        `Name: ${enquiry.name}`,
        `Phone: ${enquiry.phone}`,
        `Email: ${enquiry.email || '-'}`,
        `Service: ${enquiry.serviceName || '-'}`,
        `Subject: ${enquiry.subject || '-'}`,
        `Message: ${enquiry.message || '-'}`,
        `Page: ${enquiry.sourcePage || '-'}`,
      ].join('\n'),
    });
  } catch (err) {
    logger.warn('Enquiry email failed:', err.message);
  }
}

const inr = (n) => `Rs. ${Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const subscriptionLines = (s) => [
  `Reference: ${s.reference}`,
  `Software: ${s.productName}`,
  `Plan: ${s.planName} (${s.billingCycle})`,
  `First payment: ${inr(s.amounts?.firstPayment)} (renews at ${inr(s.amounts?.recurringTotal)} per ${s.billingCycle === 'yearly' ? 'year' : 'month'})`,
];

// Alerts Nexluit Services about a new subscription request or a payment/status change.
export async function notifySubscription(sub, headline) {
  if (!transporter || !env.smtp.notifyEmail) return;
  try {
    await transporter.sendMail({
      from: env.smtp.user,
      to: env.smtp.notifyEmail,
      subject: `${headline}: ${sub.productName} – ${sub.planName} (${sub.customer.name})`,
      text: [
        headline,
        ...subscriptionLines(sub),
        `Status: ${sub.status} · Payment mode: ${sub.mode}`,
        '',
        `Customer: ${sub.customer.name}${sub.customer.company ? `, ${sub.customer.company}` : ''}`,
        `Phone: ${sub.customer.phone}`,
        `Email: ${sub.customer.email}`,
        `GSTIN: ${sub.customer.gstin || '-'}`,
        `Address: ${[sub.customer.address, sub.customer.city, sub.customer.state, sub.customer.pincode].filter(Boolean).join(', ') || '-'}`,
        `Preferred domain: ${sub.preferredDomain || '-'}`,
        `Requirements: ${sub.requirements || '-'}`,
      ].join('\n'),
    });
  } catch (err) {
    logger.warn('Subscription email failed:', err.message);
  }
}

// Confirmation to the customer. kind: 'requested' (manual payment) or 'active' (paid online).
export async function sendSubscriptionConfirmation(sub, kind) {
  if (!transporter || !sub.customer?.email) return;
  const intro = kind === 'active'
    ? 'Thank you! Your payment was successful and your subscription is active. Our team will contact you within one working day to start setting up your software.'
    : 'Thank you! We have received your subscription request. Our team will contact you shortly with a secure payment link and next steps.';
  try {
    await transporter.sendMail({
      from: env.smtp.user,
      to: sub.customer.email,
      replyTo: env.smtp.notifyEmail || undefined,
      subject: `${kind === 'active' ? 'Subscription confirmed' : 'Subscription request received'} – ${sub.productName} (${sub.reference})`,
      text: [
        `Hello ${sub.customer.name},`,
        '',
        intro,
        '',
        ...subscriptionLines(sub),
        '',
        'Please keep your reference number for any communication with us.',
        '',
        `– ${env.billing.businessName}`,
      ].join('\n'),
    });
  } catch (err) {
    logger.warn('Customer confirmation email failed:', err.message);
  }
}
