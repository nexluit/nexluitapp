import env from '../config/env.js';
import ApiError from './ApiError.js';

const round2 = (n) => Math.round(n * 100) / 100;

// Server-side price calculation. The browser never sends amounts; they always come from the database.
export function quote(product, planKey, cycle) {
  const plan = product.plans.find((p) => p.key === planKey && p.enabled !== false);
  if (!plan) throw ApiError.badRequest('This plan is not available. Please choose another plan.');
  const recurring = cycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  if (!(recurring > 0)) throw ApiError.badRequest('This billing option is not available for the selected plan.');

  const gstPercent = env.billing.gstPercent;
  const setupFee = plan.setupFee || 0;
  const recurringTotal = round2(recurring * (1 + gstPercent / 100));
  const setupTotal = round2(setupFee * (1 + gstPercent / 100));
  return {
    planKey: plan.key,
    planName: plan.name,
    cycle,
    amounts: { recurring, setupFee, gstPercent, recurringTotal, setupTotal, firstPayment: round2(recurringTotal + setupTotal) },
  };
}
