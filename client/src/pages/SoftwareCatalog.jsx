// The one software page: ready-made platforms, AI and custom builds.
import { Check } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import SectionHead from '../components/shared/SectionHead.jsx';
import FAQSection from '../components/shared/FAQSection.jsx';
import LeadForm from '../components/forms/LeadForm.jsx';
import MobileStickyCTA from '../components/layout/MobileStickyCTA.jsx';
import AiShowcase from '../components/home/AiShowcase.jsx';
import { SolutionGrid, ProcessSteps } from '../components/home/HomeSections.jsx';
import { IncludedGrid, SubscriptionSteps, EnterpriseBand } from '../components/software/SoftwareUI.jsx';
import { SoftwareCards } from '../components/software/SoftwareShowcase.jsx';
import { PAGES, softwareFaqs, softwareProducts } from '../utils/siteContent.js';
import useFetch from '../hooks/useFetch.js';
import { getSoftwareList } from '../api/index.js';
import { getBillingFaqs, useBillingConfig } from '../utils/software.js';
import { breadcrumbSchema, faqSchema, serviceSchema, SITE_URL } from '../utils/schema.js';

const SERVICE = { slug: 'custom-web-application', name: 'Custom software development' };
const CRUMBS = [{ label: 'Home', to: '/' }, { label: 'Software', to: PAGES.software.path }];
const POINTS = ['Ready-made platforms under your brand', 'Custom web and mobile apps', 'AI assistants and automation', 'Admin dashboard with user roles', 'Payment, WhatsApp and API integrations', 'Hosting, training and support'];
const COMPARE = [
  ['Best for', 'Standard needs and a quick launch', 'Unique workflows and specific features'],
  ['Features', 'Fixed by plan: Basic, Advanced or Pro', 'Designed around your requirements'],
  ['AI features', 'Can be added as custom work', 'Planned in from the start'],
  ['Payment', 'Setup fee, then monthly or yearly plan', 'Project quote agreed before work starts'],
  ['Hosting & updates', 'Included in every plan', 'Optional maintenance after launch'],
  ['Integrations', 'As listed in the plan', 'Any system that offers an API'],
];

export default function SoftwareCatalog() {
  const { data } = useFetch(getSoftwareList, [], { cacheKey: 'software-list' });
  const billingFaqs = getBillingFaqs(useBillingConfig());
  const products = data || softwareProducts; // the static list keeps the page useful if the API is slow or down

  const listSchema = products.length ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/software/${p.slug}`, name: p.name })),
  } : null;

  return (
    <>
      <Seo {...PAGES.software} schema={[
        breadcrumbSchema(CRUMBS),
        listSchema,
        serviceSchema({ name: 'Custom and AI-powered software development', shortDescription: PAGES.software.description, subcategory: 'Software development' }, PAGES.software.path),
        faqSchema([...softwareFaqs, ...billingFaqs]),
      ]} />

      <section className="svc-hero">
        <div className="container">
          <Breadcrumbs items={CRUMBS} />
          <div className="svc-hero__grid">
            <div>
              <h1>AI-powered software, ready-made or built for you</h1>
              <p className="lead">Run one of our platforms under your brand, or let us build software around the way you work, with AI handling the repetitive parts.</p>
              <ul className="svc-hero__highlights">
                {POINTS.map((d) => <li key={d}><Check size={18} aria-hidden="true" />{d}</li>)}
              </ul>
              <div className="svc-hero__ctas">
                <a href="#ready-made" className="btn btn--primary btn--lg">See ready-made platforms</a>
                <a href="#custom" className="btn btn--secondary btn--lg">Plan a custom build</a>
              </div>
            </div>
            <div className="lead-card" id="get-started" data-hide-sticky style={{ scrollMarginTop: 96 }}>
              <h2>Tell us about your project</h2>
              <p>A few lines are enough. We will call you to discuss it.</p>
              <LeadForm service={SERVICE} idPrefix="project" division="technology" />
            </div>
          </div>
        </div>
      </section>

      {products.length > 0 && (
        <section className="section" id="ready-made" aria-labelledby="sw-list-title">
          <div className="container">
            <SectionHead id="sw-list-title" title="Ready-made platforms" lead="Choose a monthly or yearly plan. We set everything up, and a demo is free on request." />
            <SoftwareCards products={products} />
          </div>
        </section>
      )}

      <AiShowcase />

      <section className="section" id="custom" aria-labelledby="build-title">
        <div className="container">
          <SectionHead id="build-title" title="Custom software we build" lead="Pick the closest match to see features, process and common questions." />
          <SolutionGrid />
        </div>
      </section>

      <section className="section" aria-labelledby="cs-flow-title">
        <div className="container">
          <SectionHead id="cs-flow-title" title="How a custom project runs" lead="You approve the scope, the design and each milestone." />
          <ProcessSteps />
        </div>
      </section>

      <section className="section" aria-labelledby="cmp-title">
        <div className="container">
          <SectionHead id="cmp-title" title="Which one is right for you?" lead="It depends on how standard your process is." />
          <div className="sw-compare__wrap" tabIndex={0} role="region" aria-label="Ready-made and custom software compared">
            <table className="cmp">
              <thead><tr><th scope="col"><span className="visually-hidden">Aspect</span></th><th scope="col">Ready-made platform</th><th scope="col">Custom software</th></tr></thead>
              <tbody>{COMPARE.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="sw-how-title">
        <div className="container">
          <SectionHead id="sw-how-title" title="How ready-made plans work" lead="Subscribe, let us set it up, and go live." />
          <SubscriptionSteps />
          <IncludedGrid />
        </div>
      </section>

      <section className="section" id="enterprise" aria-label="Enterprise licence, demo and questions">
        <div className="container">
          <EnterpriseBand />
          <div className="sw-faq">
            <FAQSection faqs={softwareFaqs} title="Software and AI questions" id="sw-faq" />
          </div>
          <div className="sw-faq">
            <FAQSection faqs={billingFaqs} title="Billing and subscription questions" id="sw-billing-faq" />
          </div>
        </div>
      </section>
      <MobileStickyCTA service={SERVICE} />
    </>
  );
}
