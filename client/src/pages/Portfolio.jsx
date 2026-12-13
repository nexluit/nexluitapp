import { Link } from 'react-router-dom';
import { ArrowRight, Check, Layers } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import SectionHead from '../components/shared/SectionHead.jsx';
import { IndustrySolutionsSection } from '../components/home/HomeSections.jsx';
import CTABanner from '../components/shared/CTABanner.jsx';
import { PAGES, ENGINEERING_BLUEPRINTS, customDeliveryLifecycle } from '../utils/siteContent.js';
import { breadcrumbSchema } from '../utils/schema.js';
import { useConsultation } from '../components/forms/ConsultationProvider.jsx';

const CRUMBS = [{ label: 'Home', to: '/' }, { label: 'Portfolio' }];

export default function Portfolio() {
  const { openConsultation } = useConsultation();

  return (
    <>
      <Seo {...PAGES.portfolio} schema={[breadcrumbSchema(CRUMBS)]} />

      <section className="dk-hero" aria-labelledby="pf-title">
        <div className="container">
          <Breadcrumbs items={CRUMBS} />
          <div className="dk-hero__body">
            <div className="hero__pill">Portfolio &amp; Architecture</div>
            <h1 id="pf-title">Engineering blueprints &amp; <span className="dk-hero__grad">platform systems</span></h1>
            <p className="lead">
              Explore the production platform architectures and custom software systems Nexluit Services configures, customizes and deploys for B2B clients.
            </p>
            <div className="hero__ctas">
              <button type="button" className="btn btn--glow btn--lg" onClick={() => openConsultation({ name: 'Platform / Portfolio Walkthrough' })}>
                Book a Live System Walkthrough
              </button>
              <Link to="/software-development" className="btn btn--outline-white btn--lg">Custom Software Services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="blueprints-title">
        <div className="container">
          <SectionHead
            id="blueprints-title"
            eyebrow="Production Platforms"
            title="Core software platforms & technical blueprints"
            lead="Each platform below is maintained by Nexluit and can be deployed as-is under your brand or extended with custom workflows and integrations."
          />
          <div className="pf-grid">
            {ENGINEERING_BLUEPRINTS.map((item) => (
              <article key={item.slug} className="pf-card">
                <div className="pf-card__meta">
                  <span className="badge">{item.category}</span>
                  <Link to={item.to} className="link-arrow">Explore platform <ArrowRight size={14} aria-hidden="true" /></Link>
                </div>
                <h3>{item.title}</h3>
                <p><strong>Problem solved:</strong> {item.problem}</p>
                <p><strong>Solution architecture:</strong> {item.solution}</p>
                <ul className="pf-tags">
                  {item.stack.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="standards-title">
        <div className="container">
          <SectionHead
            id="standards-title"
            eyebrow="Engineering Standards"
            title="How every Nexluit build is structured"
            lead="Consistent quality practices across custom web portals, mobile apps and B2B platforms."
          />
          <div className="grid grid-3">
            <div className="card">
              <span className="icon-tile" style={{ marginBottom: 14 }}><Layers size={20} aria-hidden="true" /></span>
              <h3>Role-Based &amp; Modular</h3>
              <p className="small muted" style={{ margin: 0 }}>
                Clear separation between Admin, Staff/Partner and Customer interfaces with server-enforced permission checks.
              </p>
            </div>
            <div className="card">
              <span className="icon-tile" style={{ marginBottom: 14 }}><Check size={20} aria-hidden="true" /></span>
              <h3>Milestone Transparency</h3>
              <p className="small muted" style={{ margin: 0 }}>
                Projects progress through {customDeliveryLifecycle.length} defined stages with staging reviews before production cutover.
              </p>
            </div>
            <div className="card">
              <span className="icon-tile" style={{ marginBottom: 14 }}><ArrowRight size={20} aria-hidden="true" /></span>
              <h3>Client Case Studies</h3>
              <p className="small muted" style={{ margin: 0 }}>
                Detailed client case studies with permitted screenshots and live metrics are shared during our discovery walkthrough.
              </p>
            </div>
          </div>
        </div>
      </section>

      <IndustrySolutionsSection />

      <section className="section">
        <div className="container">
          <CTABanner
            title="Want to see a relevant system in action?"
            text="Request a live walkthrough of our ready-made platforms or discuss your custom software architecture with our engineers."
            service={{ slug: 'custom-web-application', name: 'Architecture Walkthrough' }}
          />
        </div>
      </section>
    </>
  );
}
