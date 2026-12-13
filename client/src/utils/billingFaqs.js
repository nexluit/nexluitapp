// Billing questions, shared by the pricing page and scripts/prerender.js. Keep free of browser-only code.
export const getBillingFaqs = ({ onlinePayments, gstPercent }) => [
  { question: 'What is included in the first payment?', answer: 'The one-time setup fee plus your first month or year of the plan. After that, you pay only the plan price at the start of each billing cycle.' },
  { question: 'How do I pay?', answer: !onlinePayments ? 'No payment is taken on this website. After you submit your order, our team confirms the details with you and sends a payment link. We send a new link before each renewal.' : 'Payments are processed securely by Razorpay. You can set up UPI AutoPay or pay with a debit/credit card or e-mandate (net banking). Nexluit Services never sees or stores your card details.' },
  { question: 'Can I change or cancel my plan?', answer: 'Yes. Upgrade at any time, or cancel before the next renewal date and you will not be charged again. The setup fee and payments for a cycle that has already started are not refundable.' },
  { question: 'Do I get an invoice?', answer: `Yes. Add your company name and billing address with your order and we will include them on your invoice.${gstPercent > 0 ? ' Add your GSTIN to receive a GST invoice.' : ''}` },
  { question: 'Can I buy the source code instead?', answer: 'Yes. For a one-time white-label licence with source code, installation on your own server and custom development, choose the Enterprise option and our team will share a quotation.' },
  { question: 'Is there a free demo?', answer: 'Yes. Book a free demo and we will walk you through the software before you subscribe.' },
];
