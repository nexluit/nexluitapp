import Seo from '../components/shared/Seo.jsx';
import PageHeroDark from '../components/shared/PageHeroDark.jsx';
import SectionHead from '../components/shared/SectionHead.jsx';
import FAQSection from '../components/shared/FAQSection.jsx';
import { IncludedGrid, SubscriptionSteps, EnterpriseBand } from '../components/software/SoftwareUI.jsx';
import { CardSkeletons, ErrorState, EmptyState } from '../components/ui/States.jsx';
import { SoftwareCards } from '../components/software/SoftwareShowcase.jsx';
import { PAGES } from '../utils/siteContent.js';
import useFetch from '../hooks/useFetch.js';
import { getSoftwareList } from '../api/index.js';
import { getBillingFaqs, useBillingConfig } from '../utils/software.js';
import { breadcrumbSchema, faqSchema, SITE_URL } from '../utils/schema.js';

export default function SoftwareCatalog() {
  const { data, loading, error, reload } = useFetch(getSoftwareList, [], { cacheKey: 'software-list' });
  const billingFaqs = getBillingFaqs(useBillingConfig());
  const products = data || [];

  const listSchema = products.length ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/software/${p.slug}`, name: p.name })),
  } : null;

  return (
    <>
      <Seo
        {...PAGES.software}
        schema={[breadcrumbSchema([{ label: 'Home', to: '/' }, { label: 'Software', to: '/software' }]), listSchema, faqSchema(billingFaqs)]}
      />
      <PageHeroDark
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Software' }]}
        pill="Subscription plans · Hosting & support included"
        title="Ready-made software for your business"
        lead="Launch a proven platform under your own brand in days. Choose Basic, Advanced or Pro, pay monthly or yearly, and upgrade whenever you grow."
      />

      <section className="section" aria-labelledby="sw-list-title">
        <div className="container">
          <SectionHead id="sw-list-title" title="Choose your platform" lead="Every product comes with a free demo on request, setup by our team and three subscription plans." />
          {loading && <CardSkeletons count={4} className="grid grid-2" height={300} />}
          {error && <ErrorState message={error.message} onRetry={reload} />}
          {!loading && !error && !products.length && <EmptyState title="Software plans coming soon" text="Talk to us about the software you need." />}
          {products.length > 0 && <SoftwareCards products={products} />}
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="sw-how-title">
        <div className="container">
          <SectionHead id="sw-how-title" eyebrow="How it works" title="Subscribe, set up, go live" center />
          <SubscriptionSteps />
          <IncludedGrid />
        </div>
      </section>

      <section className="section" aria-label="Enterprise licence and demo">
        <div className="container">
          <EnterpriseBand />
          <div className="sw-faq">
            <FAQSection faqs={billingFaqs} title="Billing & subscription questions" id="sw-billing-faq" />
          </div>
        </div>
      </section>
    </>
  );
}
