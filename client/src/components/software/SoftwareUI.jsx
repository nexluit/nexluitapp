// Building blocks shared by the homepage software section, the catalogue and the product pages.
import { Link } from 'react-router-dom';
import { Check, Cloud, DatabaseBackup, RefreshCw, Palette, Headset, KeyRound, Code2, PlayCircle, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { CYCLES, priceFor, formatRupees, subscribeUrl, yearlySavingPercent, included, getSteps, useBillingConfig } from '../../utils/software.js';
import { useConsultation } from '../forms/ConsultationProvider.jsx';

const includedIcons = { Cloud, DatabaseBackup, RefreshCw, Palette, Headset, KeyRound };

export function BillingToggle({ cycle, onChange, plans, id = 'billing' }) {
  const save = yearlySavingPercent(plans);
  return (
    <div className="sw-toggle" role="group" aria-label="Billing cycle" id={id}>
      {Object.entries(CYCLES).map(([key, c]) => (
        <button key={key} type="button" aria-pressed={cycle === key} onClick={() => onChange(key)}>
          {c.label}
          {key === 'yearly' && save > 0 && <span className="sw-toggle__save">Save {save}%</span>}
        </button>
      ))}
    </div>
  );
}

export function PlanCard({ product, plan, cycle, gstPercent, compact = false }) {
  const p = priceFor(plan, cycle, gstPercent);
  const features = compact ? plan.features.slice(0, 6) : plan.features;
  return (
    <article className={`sw-plan ${plan.highlighted ? 'sw-plan--featured' : ''}`} aria-labelledby={`plan-${product.slug}-${plan.key}`}>
      {plan.highlighted && <span className="sw-plan__ribbon"><Sparkles size={13} aria-hidden="true" /> Most popular</span>}
      <h3 id={`plan-${product.slug}-${plan.key}`} className="sw-plan__name">{plan.name}</h3>
      {plan.tagline && <p className="sw-plan__tagline">{plan.tagline}</p>}
      <div className="sw-plan__price">
        <strong>{formatRupees(p.recurring)}</strong>
        <span>/{CYCLES[cycle].per}</span>
      </div>
      <p className="sw-plan__meta">
        {cycle === 'yearly'
          ? <>≈ {formatRupees(p.monthlyEquivalent)}/month · <span className="sw-plan__saving">you save {formatRupees(p.yearlySaving)}</span></>
          : <>or {formatRupees(plan.yearlyPrice)}/year (2 months free)</>}
      </p>
      <p className="sw-plan__setup">
        {p.setupFee > 0 ? <>+ {formatRupees(p.setupFee)} one-time setup</> : 'No setup fee'}
        {gstPercent > 0 && <> · prices + {gstPercent}% GST</>}
      </p>
      <Link to={subscribeUrl(product.slug, plan.key, cycle)} className={`btn btn--block ${plan.highlighted ? 'btn--glow' : 'btn--primary'}`}>
        Subscribe to {plan.name}
      </Link>
      <ul className="sw-plan__features">
        {features.map((f) => <li key={f}><Check size={16} aria-hidden="true" />{f}</li>)}
      </ul>
      {compact && plan.features.length > features.length && (
        <Link to={`/software/${product.slug}#compare`} className="sw-plan__more">+ {plan.features.length - features.length} more features</Link>
      )}
    </article>
  );
}

export function PlanGrid({ product, cycle, gstPercent, compact }) {
  if (!product?.plans?.length) return <p className="muted">Pricing for this product is shared on request.</p>;
  return (
    <div className={`sw-plans sw-plans--${product.plans.length}`}>
      {product.plans.map((plan) => <PlanCard key={plan.key} product={product} plan={plan} cycle={cycle} gstPercent={gstPercent} compact={compact} />)}
    </div>
  );
}

export function IncludedGrid({ title = 'Every plan includes' }) {
  return (
    <div className="sw-included">
      <h3 className="sw-included__title">{title}</h3>
      <ul>
        {included.map((i) => {
          const I = includedIcons[i.icon];
          return (
            <li key={i.title}>
              <span className="icon-tile icon-tile--sm"><I size={18} aria-hidden="true" /></span>
              <div><strong>{i.title}</strong><span>{i.text}</span></div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// One-line payment summary under the plan cards.
export function PaymentNote({ deliveryDays }) {
  const { onlinePayments } = useBillingConfig();
  return (
    <p className="sw-fineprint">
      <ShieldCheck size={15} aria-hidden="true" />
      {onlinePayments
        ? 'Secure payments by Razorpay · UPI AutoPay, cards & net banking · Renews automatically, cancel before the next cycle'
        : 'No payment taken now · We confirm your order and send a payment link · Cancel before the next cycle'}
      {deliveryDays ? ` · Setup in ${deliveryDays}` : ''}
    </p>
  );
}

export function SubscriptionSteps() {
  const steps = getSteps(useBillingConfig());
  return (
    <ol className="sw-steps">
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className="sw-steps__num">{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

// Source-code licence and free-demo prompts. product (optional) pre-fills the enquiry.
export function EnterpriseBand({ product }) {
  const { openConsultation } = useConsultation();
  const label = product ? product.name : 'software';
  return (
    <div className="sw-enterprise">
      <div className="sw-enterprise__card">
        <span className="icon-tile icon-tile--accent"><Code2 size={22} aria-hidden="true" /></span>
        <div>
          <h3>Enterprise &amp; source-code licence</h3>
          <p>Need the {label} on your own server, with full source code, white-label rights or custom modules? Get a one-time licence quotation.</p>
        </div>
        <button type="button" className="btn btn--secondary" onClick={() => openConsultation({ name: `${product ? product.name : 'Software'} – Enterprise licence` })}>
          Get a quotation <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="sw-enterprise__card">
        <span className="icon-tile"><PlayCircle size={22} aria-hidden="true" /></span>
        <div>
          <h3>Not sure which plan fits?</h3>
          <p>Book a free live demo. We will walk you through the {label} and recommend the right plan for your business.</p>
        </div>
        <button type="button" className="btn btn--primary" onClick={() => openConsultation({ name: `${product ? product.name : 'Software'} – Free demo` })}>
          Book a free demo
        </button>
      </div>
    </div>
  );
}
