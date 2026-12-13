import { useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams, useLocation } from 'react-router-dom';
import { Lock, ShieldCheck, ArrowLeft } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import { BillingToggle } from '../components/software/SoftwareUI.jsx';
import { Input, Textarea, Select, Honeypot } from '../components/ui/Field.jsx';
import { PageLoader, ErrorState, Spinner } from '../components/ui/States.jsx';
import NotFound from './NotFound.jsx';
import Icon from '../utils/icons.jsx';
import useFetch from '../hooks/useFetch.js';
import useForm, { isEmail, isPhone } from '../hooks/useForm.js';
import { getSoftware, createSubscription, verifySubscription } from '../api/index.js';
import { useBillingConfig, priceFor, formatRupees, loadRazorpay, CYCLES, INDIAN_STATES } from '../utils/software.js';

const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const validate = (v) => ({
  name: v.name.trim().length < 2 ? 'Please enter your full name' : '',
  email: !isEmail(v.email) ? 'Please enter a valid email address' : '',
  phone: !isPhone(v.phone) ? 'Please enter a valid phone number' : '',
  gstin: v.gstin && !GSTIN.test(v.gstin.trim().toUpperCase()) ? 'Enter a valid 15-character GSTIN' : '',
  pincode: v.pincode && !/^\d{6}$/.test(v.pincode.trim()) ? 'Enter a 6-digit PIN code' : '',
  acceptTerms: !v.acceptTerms ? 'Please accept the subscription terms to continue' : '',
});

export default function SoftwareCheckout() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { gstPercent, onlinePayments } = useBillingConfig();
  const { data: product, loading, error, reload } = useFetch(() => getSoftware(slug), [slug], { cacheKey: `software-${slug}` });
  const [payError, setPayError] = useState('');
  const [paying, setPaying] = useState(false);
  // Re-opening the payment window after a cancel reuses the same order instead of creating a new one.
  const pending = useRef(null);

  const form = useForm({
    name: '', email: '', phone: '', company: '', gstin: '', address: '', city: '', state: '', pincode: '',
    preferredDomain: '', requirements: '', acceptTerms: false, website: '',
  }, validate);
  const { bind, errors, values, setField, handleSubmit, submitting, formError } = form;

  if (loading) return <PageLoader />;
  if (error?.status === 404) return <NotFound />;
  if (error) return <div className="container section"><ErrorState message={error.message} onRetry={reload} /></div>;

  const plans = product.plans || [];
  const plan = plans.find((p) => p.key === params.get('plan')) || plans.find((p) => p.highlighted) || plans[0];
  const cycle = params.get('cycle') === 'yearly' ? 'yearly' : 'monthly';
  const price = priceFor(plan, cycle, gstPercent);
  const choose = (next) => { pending.current = null; setParams({ plan: next.plan ?? plan.key, cycle: next.cycle ?? cycle }, { replace: true }); };

  if (!plan) {
    return <div className="container section"><ErrorState message="Plans for this software are shared on request. Please contact us." /></div>;
  }

  const openCheckout = async (order) => {
    const Razorpay = await loadRazorpay();
    return new Promise((resolve, reject) => {
      const rzp = new Razorpay({
        ...order.checkout,
        theme: { color: '#0b57a4' },
        modal: { ondismiss: () => reject(Object.assign(new Error('Payment was not completed. You can try again whenever you are ready.'), { dismissed: true })) },
        handler: async (resp) => {
          try {
            await verifySubscription({ reference: order.reference, ...resp });
            resolve();
          } catch (err) { reject(err); }
        },
      });
      rzp.on('payment.failed', (resp) => setPayError(resp?.error?.description || 'The payment failed. Please try again or use another method.'));
      rzp.open();
    });
  };

  const submit = async (v) => {
    setPayError('');
    const key = `${plan.key}|${cycle}|${v.email.trim().toLowerCase()}`;
    let order = pending.current?.key === key ? pending.current.order : null;
    if (!order) {
      const { acceptTerms, ...rest } = v;
      order = await createSubscription({
        ...rest, product: product.slug, plan: plan.key, cycle, acceptTerms: Boolean(acceptTerms),
        gstin: rest.gstin.trim().toUpperCase(), sourcePage: location.pathname,
      });
      pending.current = { key, order };
    }
    if (order.mode === 'online') {
      setPaying(true);
      try {
        await openCheckout(order);
      } catch (err) {
        setPaying(false);
        setPayError(err.message || 'The payment could not be completed.');
        return null;
      }
    }
    pending.current = null;
    navigate(`/software/order/${order.reference}`, { replace: true });
    return null;
  };

  const busy = submitting || paying;

  return (
    <>
      <Seo title={`Subscribe – ${product.name}`} description={`Subscribe to ${product.name}.`} path={`/software/${product.slug}/subscribe`} noindex />
      <section className="section sw-checkout">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Software', to: '/software' }, { label: product.name, to: `/software/${product.slug}` }, { label: 'Subscribe' }]} />
          <div className="sw-checkout__head">
            <h1>Subscribe to {product.name}</h1>
            <Link to={`/software/${product.slug}#pricing`} className="link-arrow"><ArrowLeft size={16} aria-hidden="true" /> Back to plans</Link>
          </div>

          <div className="sw-checkout__grid">
            <form className="form card sw-checkout__form" noValidate onSubmit={handleSubmit(submit)}>
              {formError && <div className="form-alert form-alert--error" role="alert">{formError}</div>}
              {payError && <div className="form-alert form-alert--error" role="alert">{payError}</div>}

              <fieldset className="sw-fieldset">
                <legend>Your details</legend>
                <Input label="Full name" required autoComplete="name" error={errors.name} {...bind('name')} />
                <div className="form-row">
                  <Input label="Email" type="email" required autoComplete="email" error={errors.email} hint="Invoices and login details are sent here" {...bind('email')} />
                  <Input label="Mobile number" type="tel" required autoComplete="tel" inputMode="tel" error={errors.phone} {...bind('phone')} />
                </div>
              </fieldset>

              <fieldset className="sw-fieldset">
                <legend>Billing details <span className="muted small">(for your invoice)</span></legend>
                <div className="form-row">
                  <Input label="Company / business name" autoComplete="organization" error={errors.company} {...bind('company')} />
                  <Input label="GSTIN (optional)" maxLength={15} style={{ textTransform: 'uppercase' }} error={errors.gstin} {...bind('gstin')} />
                </div>
                <Input label="Address" autoComplete="street-address" error={errors.address} {...bind('address')} />
                <div className="form-row sw-row-3">
                  <Input label="City" autoComplete="address-level2" error={errors.city} {...bind('city')} />
                  <Select label="State" placeholder="Select state" options={INDIAN_STATES} error={errors.state} {...bind('state')} />
                  <Input label="PIN code" inputMode="numeric" maxLength={6} autoComplete="postal-code" error={errors.pincode} {...bind('pincode')} />
                </div>
              </fieldset>

              <fieldset className="sw-fieldset">
                <legend>Setup preferences <span className="muted small">(optional)</span></legend>
                <Input label="Domain you want to use" placeholder="e.g. app.yourbusiness.com" error={errors.preferredDomain} {...bind('preferredDomain')} />
                <Textarea label="Anything we should know before setup?" rows={3} placeholder="e.g. your compensation plan, number of branches, data to import…" error={errors.requirements} {...bind('requirements')} />
              </fieldset>

              <Honeypot {...bind('website')} />
              <div className="field">
                <label className="checkbox" htmlFor="acceptTerms">
                  <input id="acceptTerms" type="checkbox" checked={values.acceptTerms} onChange={(e) => setField('acceptTerms', e.target.checked)}
                    aria-invalid={errors.acceptTerms ? 'true' : undefined} aria-describedby={errors.acceptTerms ? 'acceptTerms-error' : undefined} />
                  <span>
                    I agree to the <Link to="/terms" target="_blank">Terms of Use</Link> and <Link to="/refund-policy" target="_blank">Refund Policy</Link>, and{' '}
                    {onlinePayments ? 'I authorise automatic renewal' : 'I understand the plan renews by payment link'} at {formatRupees(price.recurringTotal, true)} per {CYCLES[cycle].per} until I cancel.
                  </span>
                </label>
                {errors.acceptTerms && <span className="field-error" id="acceptTerms-error">{errors.acceptTerms}</span>}
              </div>

              <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={busy}>
                {busy ? <><Spinner /> {paying ? 'Waiting for payment…' : 'Please wait…'}</>
                  : onlinePayments ? <><Lock size={16} aria-hidden="true" /> Pay {formatRupees(price.firstPayment, true)} securely</> : 'Submit subscription request'}
              </button>
              <p className="small muted sw-secure-note">
                <ShieldCheck size={15} aria-hidden="true" />
                {onlinePayments
                  ? 'Payments are processed by Razorpay (PCI-DSS compliant). Pay by UPI AutoPay, card or net banking. Nexluit Services never sees your card details.'
                  : 'No payment is taken now. Our team will confirm your order and send a secure payment link within one working day.'}
              </p>
            </form>

            <aside className="sw-summary" aria-labelledby="sw-summary-title">
              <div className="card">
                <div className="sw-summary__product">
                  <span className="sw-intro__icon"><Icon name={product.icon} size={22} /></span>
                  <div><h2 id="sw-summary-title">{product.name}</h2><span className="small muted">Order summary</span></div>
                </div>

                <div className="sw-summary__plans" role="radiogroup" aria-label="Plan">
                  {plans.map((p) => (
                    <label key={p.key} className={`sw-radio ${p.key === plan.key ? 'is-checked' : ''}`}>
                      <input type="radio" name="plan" value={p.key} checked={p.key === plan.key} onChange={() => choose({ plan: p.key })} />
                      <span className="sw-radio__name">{p.name}{p.highlighted && <span className="badge badge--accent">Popular</span>}</span>
                      <span className="sw-radio__price">{formatRupees(cycle === 'yearly' ? p.yearlyPrice : p.monthlyPrice)}<small>/{CYCLES[cycle].short}</small></span>
                    </label>
                  ))}
                </div>
                <BillingToggle cycle={cycle} onChange={(c) => choose({ cycle: c })} plans={plans} id="sw-checkout-billing" />

                <dl className="sw-summary__lines">
                  <div><dt>{plan.name} plan ({CYCLES[cycle].label.toLowerCase()})</dt><dd>{formatRupees(price.recurring)}</dd></div>
                  {price.setupFee > 0 && <div><dt>One-time setup fee</dt><dd>{formatRupees(price.setupFee)}</dd></div>}
                  {gstPercent > 0 && <div><dt>GST ({gstPercent}%)</dt><dd>{formatRupees(price.recurringTax + price.setupTax, true)}</dd></div>}
                  <div className="sw-summary__total"><dt>{onlinePayments ? 'Due today' : 'First payment'}</dt><dd>{formatRupees(price.firstPayment, true)}</dd></div>
                </dl>
                <p className="small muted" style={{ margin: 0 }}>
                  Then {formatRupees(price.recurringTotal, true)} per {CYCLES[cycle].per}{gstPercent > 0 ? ' incl. GST' : ''}{onlinePayments ? ', renewing automatically' : ', by payment link'}. Cancel any time before your next renewal.
                </p>
                {cycle === 'monthly' && price.yearlySaving > 0 && (
                  <button type="button" className="sw-upsell" onClick={() => choose({ cycle: 'yearly' })}>
                    Switch to yearly and save {formatRupees(price.yearlySaving)} a year
                  </button>
                )}
              </div>
              <ul className="sw-summary__assure">
                <li>Setup in {product.deliveryDays || 'a few working days'}</li>
                <li>Hosting, SSL, backups &amp; updates included</li>
                <li>Upgrade any time · you own your data</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
