import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import SectionHead from '../components/shared/SectionHead.jsx';
import FAQSection from '../components/shared/FAQSection.jsx';
import LeadForm from '../components/forms/LeadForm.jsx';
import MobileStickyCTA from '../components/layout/MobileStickyCTA.jsx';
import { SolutionGrid, ProcessSteps } from '../components/home/HomeSections.jsx';
import { PAGES, softwareFaqs } from '../utils/siteContent.js';
import { breadcrumbSchema, faqSchema, serviceSchema } from '../utils/schema.js';

const SERVICE = { slug: 'custom-web-application', name: 'Custom software development' };
const CRUMBS = [{ label: 'Home', to: '/' }, { label: 'Custom Software Development', to: PAGES.customSoftware.path }];
const DELIVERABLES = ['Web application, mobile app or both', 'Admin dashboard with user roles', 'Reports designed for your decisions', 'Payment, WhatsApp and API integrations', 'Cloud deployment, SSL and backups', 'Team training and documentation'];
const COMPARE = [
  ['Best for', 'Standard needs and a quick launch', 'Unique workflows and specific features'],
  ['Features', 'Fixed by plan: Basic, Advanced or Pro', 'Designed around your requirements'],
  ['Payment', 'Setup fee, then monthly or yearly plan', 'Project quote agreed before work starts'],
  ['Hosting & updates', 'Included in every plan', 'Optional maintenance after launch'],
  ['Integrations', 'As listed in the plan', 'Any system that offers an API'],
];

export default function CustomSoftware() {
  return (
    <>
      <Seo {...PAGES.customSoftware} schema={[
        breadcrumbSchema(CRUMBS),
        serviceSchema({ name: SERVICE.name, shortDescription: PAGES.customSoftware.description, subcategory: 'Software development' }, PAGES.customSoftware.path),
        faqSchema(softwareFaqs),
      ]} />

      <section className="svc-hero">
        <div className="container">
          <Breadcrumbs items={CRUMBS} />
          <div className="svc-hero__grid">
            <div>
              <h1>Custom software development for growing businesses</h1>
              <p className="lead">Nexluit Services plans, designs and builds software around the way your business works: web applications, mobile apps, CRM, ERP, billing and more.</p>
              <ul className="svc-hero__highlights">
                {DELIVERABLES.map((d) => <li key={d}><Check size={18} aria-hidden="true" />{d}</li>)}
              </ul>
              <div className="svc-hero__ctas">
                <a href="#get-started" className="btn btn--primary btn--lg">Get a free quote</a>
                <Link to="/software" className="btn btn--secondary btn--lg">See ready-made software</Link>
              </div>
            </div>
            <div className="lead-card" id="get-started" data-hide-sticky style={{ scrollMarginTop: 96 }}>
              <h2>Tell us about your project</h2>
              <p>A few lines are enough. We will call you to discuss it.</p>
              <LeadForm service={SERVICE} idPrefix="project" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="build-title">
        <div className="container">
          <SectionHead id="build-title" title="What we build" lead="Pick the closest match to see features, process and common questions." />
          <SolutionGrid />
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="cs-flow-title">
        <div className="container">
          <SectionHead id="cs-flow-title" title="How a project runs" lead="You approve the scope, the design and each milestone." />
          <ProcessSteps />
        </div>
      </section>

      <section className="section" aria-labelledby="cmp-title">
        <div className="container">
          <SectionHead id="cmp-title" title="Custom software or a ready-made platform?" lead="Both are good answers. The right one depends on how standard your process is." />
          <div className="sw-compare__wrap" tabIndex={0} role="region" aria-label="Ready-made and custom software compared">
            <table className="cmp">
              <thead><tr><th scope="col"><span className="visually-hidden">Aspect</span></th><th scope="col">Ready-made software</th><th scope="col">Custom software</th></tr></thead>
              <tbody>{COMPARE.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
          <Link to="/software" className="link-arrow" style={{ marginTop: 24 }}>Browse ready-made software and pricing <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section section--alt" aria-label="Questions">
        <div className="container" style={{ maxWidth: 900 }}>
          <FAQSection faqs={softwareFaqs} title="Custom software: common questions" id="cs-faq" />
        </div>
      </section>
      <MobileStickyCTA service={SERVICE} />
    </>
  );
}
