import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CircleCheck, ExternalLink, Info } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import PageHeroDark from '../components/shared/PageHeroDark.jsx';
import SectionHead from '../components/shared/SectionHead.jsx';
import FAQSection from '../components/shared/FAQSection.jsx';
import { BillingToggle, PlanGrid, PaymentNote, IncludedGrid, SubscriptionSteps, EnterpriseBand } from '../components/software/SoftwareUI.jsx';
import { PageLoader, ErrorState } from '../components/ui/States.jsx';
import NotFound from './NotFound.jsx';
import useFetch from '../hooks/useFetch.js';
import { getSoftware } from '../api/index.js';
import { useBillingConfig, subscribeUrl, CYCLES } from '../utils/software.js';
import { useConsultation } from '../components/forms/ConsultationProvider.jsx';
import { breadcrumbSchema, faqSchema, SITE_URL } from '../utils/schema.js';

export default function SoftwareProduct() {
  const { slug } = useParams();
  const { data: product, loading, error, reload } = useFetch(() => getSoftware(slug), [slug], { cacheKey: `software-${slug}` });
  const { gstPercent } = useBillingConfig();
  const { openConsultation } = useConsultation();
  const [cycle, setCycle] = useState('monthly');

  if (loading) return <PageLoader />;
  if (error?.status === 404) return <NotFound />;
  if (error) return <div className="container section"><ErrorState message={error.message} onRetry={reload} /></div>;

  const plans = product.plans || [];
  const featured = plans.find((p) => p.highlighted) || plans[0];
  const prices = plans.map((p) => p.monthlyPrice).filter((n) => n > 0);
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    description: product.shortDescription,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: `${SITE_URL}/software/${product.slug}`,
    ...(prices.length ? {
      offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: prices.length },
    } : {}),
  };

  return (
    <>
      <Seo
        title={product.seo?.title || `${product.name} – Subscription Plans | Nexluit Services`}
        description={product.seo?.description || product.shortDescription}
        path={`/software/${product.slug}`}
        schema={[breadcrumbSchema([{ label: 'Home', to: '/' }, { label: 'Software', to: '/software' }, { label: product.name, to: `/software/${product.slug}` }]), productSchema, product.faqs?.length ? faqSchema(product.faqs) : null]}
      />
      <PageHeroDark
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Software', to: '/software' }, { label: product.name }]}
        icon={product.icon}
        pill="Basic · Advanced · Pro plans"
        title={product.name}
        lead={product.tagline}
      >
        <div className="hero__ctas">
          {featured && <Link to={subscribeUrl(product.slug, featured.key, cycle)} className="btn btn--glow btn--lg">Subscribe now</Link>}
          <a href="#pricing" className="btn btn--secondary btn--lg">See pricing</a>
          {product.demoUrl
            ? <a href={product.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--lg">Live demo <ExternalLink size={16} aria-hidden="true" /></a>
            : <button type="button" className="btn btn--ghost btn--lg" onClick={() => openConsultation({ name: `${product.name} – Free demo` })}>Book a demo</button>}
        </div>
      </PageHeroDark>

      <section className="section" id="pricing" aria-labelledby="sw-pricing-title">
        <div className="container">
          <div className="sw-pricing-head sw-pricing-head--page">
            <div>
              <div className="eyebrow">Pricing</div>
              <h2 id="sw-pricing-title">Simple plans that grow with you</h2>
              <p className="muted" style={{ margin: 0 }}>Billed {CYCLES[cycle].label.toLowerCase()}. One-time setup fee charged with the first payment.</p>
            </div>
            <BillingToggle cycle={cycle} onChange={setCycle} plans={plans} id="sw-page-billing" />
          </div>
          <PlanGrid product={product} cycle={cycle} gstPercent={gstPercent} />
          <PaymentNote deliveryDays={product.deliveryDays} />

          {product.comparison?.length > 0 && (
            <div className="sw-compare" id="compare">
              <h3>Compare plans</h3>
              <div className="sw-compare__wrap" tabIndex={0} role="region" aria-label="Plan comparison table">
                <table>
                  <thead>
                    <tr><th scope="col">Feature</th>{plans.map((p) => <th scope="col" key={p.key} className={p.highlighted ? 'is-featured' : ''}>{p.name}</th>)}</tr>
                  </thead>
                  <tbody>
                    {product.comparison.map((r) => (
                      <tr key={r.feature}>
                        <th scope="row">{r.feature}</th>
                        {plans.map((p, i) => {
                          const v = r.values?.[['basic', 'advanced', 'pro'].indexOf(p.key)] ?? r.values?.[i] ?? '';
                          return (
                            <td key={p.key} className={p.highlighted ? 'is-featured' : ''}>
                              {v === '✓' ? <><CircleCheck size={18} className="yes" aria-hidden="true" /><span className="visually-hidden">Included</span></>
                                : v === '—' || v === '' ? <><span aria-hidden="true" className="no">—</span><span className="visually-hidden">Not included</span></> : v}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {product.complianceNote && (
            <p className="notice sw-compliance"><Info size={16} aria-hidden="true" /> {product.complianceNote}</p>
          )}
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="sw-steps-title">
        <div className="container">
          <SectionHead id="sw-steps-title" eyebrow="How it works" title="From subscription to go-live" center />
          <SubscriptionSteps />
          <IncludedGrid />
        </div>
      </section>

      <section className="section" aria-label="Questions">
        <div className="container">
          <EnterpriseBand product={product} />
          {product.faqs?.length > 0 && (
            <div className="sw-faq"><FAQSection faqs={product.faqs} title={`${product.name}: questions`} id="sw-product-faq" /></div>
          )}
        </div>
      </section>
    </>
  );
}
