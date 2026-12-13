import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import SectionHead from '../components/shared/SectionHead.jsx';
import AiShowcase from '../components/home/AiShowcase.jsx';
import ConsultationForm from '../components/forms/ConsultationForm.jsx';
import FAQSection from '../components/shared/FAQSection.jsx';
import MobileStickyCTA from '../components/layout/MobileStickyCTA.jsx';
import Icon from '../utils/icons.jsx';
import {
  PAGES, customDeliveryLifecycle, softwareFaqs, softwareSolutions,
} from '../utils/siteContent.js';
import { breadcrumbSchema, faqSchema, serviceSchema } from '../utils/schema.js';

const CRUMBS = [{ label: 'Home', to: '/' }, { label: 'Software Development' }];
const SERVICE = { slug: 'custom-web-application', name: 'Custom Software Development' };

const SPECIALTIES = [
  { title: 'Custom Business Software & ERP', desc: 'End-to-end internal systems uniting sales, procurement, stock, finance and executive dashboards.', to: '/services/website-app-development/business-management-software', icon: 'LayoutDashboard' },
  { title: 'CRM & Lead Management', desc: 'Capture multi-channel leads, automate follow-up reminders and track sales conversion pipelines.', to: '/services/website-app-development/crm-development', icon: 'Users' },
  { title: 'Inventory & GST Billing', desc: 'Real-time multi-warehouse stock control, purchase orders, GST invoicing and payment tracking.', to: '/services/website-app-development/inventory-management-system', icon: 'Receipt' },
  { title: 'HRMS & Attendance Systems', desc: 'Employee onboarding, leave approvals, attendance logs and payroll-ready HR reporting.', to: '/services/website-app-development/employee-hr-management-system', icon: 'ClipboardCheck' },
  { title: 'Marketplace & Web Applications', desc: 'Multi-user web portals, B2B ordering platforms and SaaS applications built for scale.', to: '/services/website-app-development/custom-web-application', icon: 'Globe' },
  { title: 'Android & iOS Mobile Apps', desc: 'Customer apps, field-force tools and delivery partner apps published on Play Store & App Store.', to: '/services/website-app-development/android-ios-app-development', icon: 'Smartphone' },
  { title: 'AI Automation & Chatbots', desc: 'Practical AI assistants for support, invoice OCR, lead scoring and demand forecasting.', to: '/services/website-app-development/ai-chatbot-development', icon: 'Bot' },
  { title: 'API Integration, UI/UX & Maintenance', desc: 'Payment gateways, WhatsApp Business APIs, Figma wireframes and ongoing AMC support.', to: '/services/website-app-development/api-integration', icon: 'Plug' },
];

export default function SoftwareDevelopment() {
  return (
    <>
      <Seo
        {...PAGES.softwareDevelopment}
        schema={[
          breadcrumbSchema(CRUMBS),
          serviceSchema({ name: 'Custom Software Development', shortDescription: PAGES.softwareDevelopment.description, subcategory: 'Software Engineering' }, PAGES.softwareDevelopment.path),
          faqSchema(softwareFaqs),
        ]}
      />

      <section className="sw-hero" aria-labelledby="sd-title">
        <div className="container">
          <Breadcrumbs items={CRUMBS} />
          <div className="sw-hero__grid">
            <div>
              <div className="hero__pill">Technology &amp; Software Solutions</div>
              <h1 id="sd-title">Custom software engineered around your business workflow</h1>
              <p className="lead">
                From ERP, CRM, billing and HRMS systems to Android/iOS apps, API integrations and AI automation — we scope, design, build and maintain software built specifically for your operations.
              </p>
              <ul className="sw-hero__highlights">
                <li><Check size={16} aria-hidden="true" /><span>Written scope, wireframes &amp; quote before coding</span></li>
                <li><Check size={16} aria-hidden="true" /><span>Milestone staging demos every sprint</span></li>
                <li><Check size={16} aria-hidden="true" /><span>Web, Android, iOS &amp; REST API architecture</span></li>
                <li><Check size={16} aria-hidden="true" /><span>Deployment, staff training &amp; ongoing maintenance</span></li>
              </ul>
              <div className="hero__ctas">
                <a href="#get-started" className="btn btn--glow btn--lg">Start Project Enquiry <ArrowRight size={17} aria-hidden="true" /></a>
                <Link to="/portfolio" className="btn btn--outline-white btn--lg">View Architecture Blueprints</Link>
              </div>
            </div>

            <aside className="sw-hero__frame" aria-label="Core engineering services">
              <div className="sw-hero__frame-head">
                <span>Engineering Scope</span>
                <span>Web · Mobile · AI</span>
              </div>
              <ul className="sw-hero__frame-list">
                {softwareSolutions.slice(0, 4).map((s) => (
                  <li key={s.title}>
                    <Icon name={s.icon} size={17} style={{ color: '#60a5fa', flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong>{s.title}</strong>
                      <span>{s.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cap-title">
        <div className="container">
          <SectionHead
            id="cap-title"
            eyebrow="Capabilities"
            title="What we design and engineer"
            lead="Select any service area to inspect capabilities, architecture details and request a scope quotation."
            action={<Link to="/services/website-app-development" className="btn btn--secondary">Browse all 49 tech services</Link>}
          />
          <div className="grid grid-4">
            {SPECIALTIES.map((sp) => (
              <Link key={sp.title} to={sp.to} className="card card--hover service-card">
                <span className="icon-tile"><Icon name={sp.icon} size={20} /></span>
                <h3>{sp.title}</h3>
                <p>{sp.desc}</p>
                <span className="link-arrow">View details <ArrowRight size={14} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AiShowcase />

      <section className="section section--navy" aria-labelledby="lifecycle-title">
        <div className="container">
          <SectionHead
            id="lifecycle-title"
            eyebrow="Delivery Process"
            title="Seven stages from discovery to long-term support"
            lead="Transparent execution with explicit approval gates so you always know what is being built and why."
          />
          <div className="grid grid-4">
            {customDeliveryLifecycle.map((step, i) => (
              <div key={step.title} className="card" style={{ background: '#0f294a', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}>
                <span className="badge" style={{ background: 'rgba(37,99,235,0.28)', color: '#93c5fd', marginBottom: 12 }}>Stage 0{i + 1}</span>
                <h3 style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: 6 }}>{step.title}</h3>
                <p style={{ margin: 0, fontSize: '0.875rem' }}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="get-started" aria-labelledby="sd-quote-title" style={{ scrollMarginTop: 96 }}>
        <div className="container">
          <div className="consult">
            <div>
              <div className="eyebrow" style={{ color: '#93c5fd' }}>Project Enquiry</div>
              <h2 id="sd-quote-title">Tell us what you want to build</h2>
              <p className="lead">
                Share your workflow goals, target platforms and timeline. We schedule a discovery call and prepare a written feature scope and quotation before any development starts.
              </p>
            </div>
            <div className="card" data-hide-sticky>
              <ConsultationForm service={SERVICE} initialDivision="technology" compact />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-label="Software development questions">
        <div className="container home-faq">
          <FAQSection faqs={softwareFaqs} title="Custom software development FAQs" id="sd-faq" />
        </div>
      </section>

      <MobileStickyCTA service={SERVICE} />
    </>
  );
}
