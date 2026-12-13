// Subscription pricing for every ready-made product: one product at a time, monthly or yearly.
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import SectionHead from '../components/shared/SectionHead.jsx';
import FAQSection from '../components/shared/FAQSection.jsx';
import { BillingToggle, PlanGrid, PlanComparison, PaymentNote, IncludedGrid, SubscriptionSteps, EnterpriseBand } from '../components/software/SoftwareUI.jsx';
import { CardSkeletons, ErrorState } from '../components/ui/States.jsx';
import Icon from '../utils/icons.jsx';
import useFetch from '../hooks/useFetch.js';
import { getSoftware, getSoftwareList } from '../api/index.js';
import { useBillingConfig } from '../utils/software.js';
import { getBillingFaqs } from '../utils/billingFaqs.js';
import { PAGES, softwareProducts } from '../utils/siteContent.js';
import { breadcrumbSchema, faqSchema } from '../utils/schema.js';

const CRUMBS = [{ label: 'Home', to: '/' }, { label: 'Pricing', to: PAGES.pricing.path }];

export default function Pricing() {
  const [params, setParams] = useSearchParams();
  const [cycle, setCycle] = useState('yearly');
  const billing = useBillingConfig();
  const faqs = getBillingFaqs(billing);
  const { data: list } = useFetch(getSoftwareList, [], { cacheKey: 'software-list' });
  const products = list?.length ? list : softwareProducts; // the static names keep the tabs usable while loading
  const slug = (products.find((p) => p.slug === params.get('product')) || products[0]).slug;
  const { data: product, error, reload } = useFetch(() => getSoftware(slug), [slug], { cacheKey: `software-${slug}` });
  const ready = product?.slug === slug; // false while switching, so prices never show under the wrong product

  return (
    <>
      <Seo {...PAGES.pricing} schema={[breadcrumbSchema(CRUMBS), faqSchema(faqs)]} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={CRUMBS} />
          <h1>Plans that grow with your business</h1>
          <p className="lead">Pick a platform, then a plan. You see the setup fee and your first payment before you order.</p>
        </div>
      </section>

      <section className="section pr-main" id="plans" aria-label="Subscription plans">
        <div className="container">
          <div className="pr-products" role="group" aria-label="Choose a product">
            {products.map((p) => (
              <button key={p.slug} type="button" aria-pressed={p.slug === slug} onClick={() => setParams({ product: p.slug }, { replace: true, preventScrollReset: true })}>
                <span className="icon-tile icon-tile--sm"><Icon name={p.icon} size={18} /></span>
                <span>{p.name}</span>
              </button>
            ))}
          </div>

          {!ready && !error && <CardSkeletons count={3} height={460} />}
          {!ready && error && <ErrorState message={error.message} onRetry={reload} />}
          {ready && (
            <>
              <div className="pr-head">
                <div>
                  <h2>{product.name}</h2>
                  <p>{product.tagline}</p>
                  <Link to={`/software/${slug}`} className="link-arrow">See all features <ArrowRight size={15} aria-hidden="true" /></Link>
                </div>
                <BillingToggle cycle={cycle} onChange={setCycle} plans={product.plans} />
              </div>
              <PlanGrid product={product} cycle={cycle} gstPercent={billing.gstPercent} />
              <PaymentNote deliveryDays={product.deliveryDays} />
              <PlanComparison product={product} />
              {product.complianceNote && <p className="notice sw-compliance"><Info size={16} aria-hidden="true" /> {product.complianceNote}</p>}
            </>
          )}
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pr-how">
        <div className="container">
          <SectionHead id="pr-how" title="How your subscription works" lead="From choosing a plan to going live." />
          <SubscriptionSteps />
          <IncludedGrid />
        </div>
      </section>

      <section className="section" id="enterprise" aria-label="Enterprise licence, demo and billing questions">
        <div className="container">
          <EnterpriseBand />
          <div className="sw-faq"><FAQSection faqs={faqs} title="Billing questions" id="pr-faq" /></div>
        </div>
      </section>
    </>
  );
}
