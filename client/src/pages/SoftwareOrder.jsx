import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CircleCheck, Clock, TriangleAlert, Copy } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import { PageLoader, ErrorState } from '../components/ui/States.jsx';
import useFetch from '../hooks/useFetch.js';
import { getSubscriptionStatus } from '../api/index.js';
import { formatRupees, CYCLES } from '../utils/software.js';
import { formatDate } from '../utils/format.js';
import { useSite } from '../context/SiteContext.jsx';
import { waLink } from '../utils/siteContent.js';

const VIEW = {
  active: { icon: CircleCheck, tone: 'success', title: 'Payment successful — your subscription is active', text: 'Thank you! Our team will contact you within one working day to start setting up your software.' },
  authenticated: { icon: CircleCheck, tone: 'success', title: 'Payment received', text: 'Your payment method is confirmed and your subscription is being activated. You will receive a confirmation email shortly.' },
  requested: { icon: CircleCheck, tone: 'success', title: 'Subscription request received', text: 'Thank you! Our team will call you to confirm the details and send a secure payment link within one working day.' },
  created: { icon: Clock, tone: 'warning', title: 'Payment not completed yet', text: 'Your order is saved but the payment has not been completed. You can finish it using the secure link below, or contact us for help.' },
  pending: { icon: TriangleAlert, tone: 'warning', title: 'Renewal payment pending', text: 'The latest renewal could not be charged. Razorpay will retry automatically; you can also update your payment method using the link below.' },
  halted: { icon: TriangleAlert, tone: 'error', title: 'Subscription paused for non-payment', text: 'Please contact us to restart your subscription.' },
};
const ended = { icon: TriangleAlert, tone: 'muted', title: 'This subscription has ended', text: 'Contact us if you would like to restart it.' };

export default function SoftwareOrder() {
  const { reference } = useParams();
  const { settings } = useSite();
  const { data, loading, error, reload } = useFetch(() => getSubscriptionStatus(reference), [reference]);
  const polls = useRef(0);

  // Right after checkout Razorpay may still be activating the subscription: re-check a few times.
  useEffect(() => {
    if (!data || !['authenticated', 'created'].includes(data.status) || polls.current >= 4) return undefined;
    const t = setTimeout(() => { polls.current += 1; reload(); }, 4000);
    return () => clearTimeout(t);
  }, [data, reload]);

  if (loading && !data) return <PageLoader />;
  if (error) return <div className="container section"><ErrorState message={error.message} onRetry={reload} /></div>;

  const v = VIEW[data.status] || ended;
  const I = v.icon;
  const wa = settings?.contact?.whatsapp;

  return (
    <>
      <Seo title="Your subscription" path={`/software/order/${data.reference}`} noindex />
      <section className="section sw-order">
        <div className="container">
          <div className="card sw-order__card">
            <span className={`sw-order__icon sw-order__icon--${v.tone}`}><I size={34} aria-hidden="true" /></span>
            <h1>{v.title}</h1>
            <p className="lead">{v.text}</p>

            <div className="sw-order__ref">
              <span>Your reference</span>
              <strong>{data.reference}</strong>
              <button type="button" className="icon-btn" aria-label="Copy reference" onClick={() => navigator.clipboard?.writeText(data.reference)}><Copy size={16} /></button>
            </div>

            <dl className="sw-summary__lines sw-order__lines">
              <div><dt>Software</dt><dd>{data.productName}</dd></div>
              <div><dt>Plan</dt><dd>{data.planName} · {CYCLES[data.billingCycle]?.label}</dd></div>
              <div><dt>First payment</dt><dd>{formatRupees(data.amounts?.firstPayment, true)}</dd></div>
              <div><dt>Renews at</dt><dd>{formatRupees(data.amounts?.recurringTotal, true)} / {CYCLES[data.billingCycle]?.per}</dd></div>
              {data.currentEnd && <div><dt>Next renewal</dt><dd>{formatDate(data.currentEnd)}</dd></div>}
            </dl>

            <div className="hero__ctas" style={{ justifyContent: 'center' }}>
              {data.manageUrl && ['created', 'pending', 'active', 'authenticated'].includes(data.status) && (
                <a href={data.manageUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                  {data.status === 'created' ? 'Complete payment' : 'Manage payment method'}
                </a>
              )}
              {wa && <a href={waLink(wa, `Hi Nexluit Services, my software subscription reference is ${data.reference}.`)} target="_blank" rel="noopener noreferrer" className="btn btn--wa">WhatsApp us</a>}
              <Link to={`/software/${data.productSlug}`} className="btn btn--secondary">Back to {data.productName}</Link>
            </div>
            <p className="small muted" style={{ marginTop: 24, marginBottom: 0 }}>Please quote your reference number in any message to us.</p>
          </div>
        </div>
      </section>
    </>
  );
}
