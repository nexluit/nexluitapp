import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import Icon from '../utils/icons.jsx';
import { PAGES, values } from '../utils/siteContent.js';
import { useConsultation } from '../components/forms/ConsultationProvider.jsx';
import useScrollReveal from '../hooks/useScrollReveal.js';
import useOffscreenPause from '../hooks/useOffscreenPause.js';
import { useSite } from '../context/SiteContext.jsx';
import { organizationSchema } from '../utils/schema.js';

// Hero card: everyday problems clients bring to us.
const PROBLEMS = [
  { title: 'Data scattered across spreadsheets', text: 'Sales, stock, billing and staff records in one system.', icon: 'LayoutDashboard', tone: 'blue' },
  { title: 'Leads that slip away', text: 'Every enquiry captured, assigned and followed up.', icon: 'Target', tone: 'teal' },
  { title: 'Hours lost to repetitive work', text: 'AI and automation for data entry, replies and reports.', icon: 'Bot', tone: 'violet' },
  { title: 'Filing dates that creep up', text: 'GST, income tax and MCA due dates planned ahead.', icon: 'CalendarCheck', tone: 'amber' },
  { title: 'Confusing paperwork', text: 'A clear document checklist for each registration.', icon: 'ScrollText', tone: 'rose' },
];

// Business stages: each card links to the page that fits that stage.
const STAGES = [
  { title: 'Starting out', text: 'Choose the right structure and register your company, LLP or firm.', cta: 'Register a business', icon: 'Lightbulb', to: '/services/business-registration', tone: 'blue' },
  { title: 'Going online', text: 'Open a store, marketplace or learning portal on a ready-made platform.', cta: 'See platforms', icon: 'Store', to: '/software#ready-made', tone: 'teal' },
  { title: 'Getting organised', text: 'Replace manual work with a CRM, ERP or app shaped to your process.', cta: 'Plan your software', icon: 'Workflow', to: '/software#custom', tone: 'violet' },
  { title: 'Staying on track', text: 'Keep returns, annual filings and payroll moving through the year.', cta: 'View compliance', icon: 'CalendarCheck', to: '/services?pillar=tax-compliance', tone: 'amber' },
  { title: 'Branching out', text: 'Get the food licence, export code or ISO certificate buyers ask for.', cta: 'Check licences', icon: 'Globe', to: '/services?pillar=licences-iso', tone: 'rose' },
];

const APPROACH = [
  { title: 'Understand your goal', text: 'We listen first, then recommend the software or service that fits.' },
  { title: 'Agree the scope and quote', text: 'You see the features or document checklist, and the fee, before work starts.' },
  { title: 'Build or prepare', text: 'Software is built in milestones. Filings are prepared and reviewed.' },
  { title: 'Keep you informed', text: 'You get demos and updates at every stage.' },
  { title: 'Support what comes next', text: 'Maintenance, upgrades, renewals and returns continue after delivery.' },
];

const AUDIENCE = [
  { label: 'Founders & startups', icon: 'Rocket' },
  { label: 'Small businesses', icon: 'Briefcase' },
  { label: 'NGOs, societies & trusts', icon: 'HeartHandshake' },
  { label: 'Growing companies', icon: 'Building2' },
  { label: 'Online sellers & marketplaces', icon: 'Store' },
];

function HeroBoard() {
  return (
    <div className="ab-board">
      <div className="ab-board__card">
        <div className="ab-board__head">Problems we take off your desk</div>
        <ul className="ab-board__list">
          {PROBLEMS.map((p, i) => (
            <li key={p.title} className={`ab-tone--${p.tone}`} style={{ animationDelay: `${0.15 + i * 0.1}s` }}>
              <span className="ab-board__icon"><Icon name={p.icon} size={18} /></span>
              <span className="ab-board__text"><strong>{p.title}</strong><small>{p.text}</small></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function About() {
  const { openConsultation } = useConsultation();
  const { settings } = useSite();
  useScrollReveal('.about > .section');
  const heroRef = useRef(null);
  useOffscreenPause(heroRef);

  return (
    <div className="about">
      <Seo {...PAGES.about} schema={[organizationSchema(settings)]} />

      {/* ---------- Hero ---------- */}
      <section ref={heroRef} className="ab-hero" aria-labelledby="about-title">
        <div className="hero__bg" aria-hidden="true"><i /><i /><i /></div>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div className="ab-hero__grid">
            <div className="reveal">
              <p className="hero__pill">About Nexluit Services</p>
              <h1 id="about-title">An AI-powered software company that <span className="ab-hero__grad">understands business</span></h1>
              <p className="lead">Nexluit Services builds software with practical AI for growing companies, and takes care of the registration and compliance work that comes with running one.</p>
              <div className="hero__ctas">
                <Link to="/software" className="btn btn--glow btn--lg">Explore our software <ArrowRight size={18} aria-hidden="true" /></Link>
                <button type="button" className="btn btn--secondary btn--lg" onClick={() => openConsultation()}>Talk to an Expert</button>
              </div>
            </div>
            <HeroBoard />
          </div>
        </div>
      </section>

      {/* ---------- Who we are + approach ---------- */}
      <section className="section" aria-labelledby="who-title">
        <div className="container ab-who">
          <div>
            <h2 id="who-title">Software first, with the business side covered</h2>
            <div className="prose">
              <p>Growing businesses run on two things: systems that work and paperwork that is in order. Usually that means one vendor for software, another for registration and a third for filings. Nexluit Services brings them together.</p>
              <p>Our main work is software: CRM, ERP, billing, inventory and e-commerce systems, websites, and Android and iOS apps, plus ready-made platforms you can launch under your own brand. Where it saves your team real work, we build AI in: assistants that answer customers, tools that read documents, and forecasts from your own data.</p>
              <p>Alongside it, we support founders, small businesses and NGOs with company registration, GST and income tax, MCA/ROC compliance, licences and ISO certification.</p>
            </div>
            {/* [ADD VERIFIED COMPANY STORY: founding year, founders, office locations — only verified facts] */}
          </div>
          <div className="ab-approach">
            <h3>Our approach</h3>
            <ol>
              {APPROACH.map((a, i) => (
                <li key={a.title}>
                  <span className="ab-approach__num">{String(i + 1).padStart(2, '0')}</span>
                  <div><strong>{a.title}</strong><p>{a.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Where to start, by business stage ---------- */}
      <section className="section section--alt" aria-labelledby="do-title">
        <div className="container">
          <div className="section-head section-head--center">
            <h2 id="do-title">Where is your business today?</h2>
            <p className="lead">Pick the stage that sounds like you, and we’ll take it from there.</p>
          </div>
          <div className="ab-pillars">
            {STAGES.map((p) => (
              <Link key={p.title} to={p.to} className={`ab-pillar ab-tone--${p.tone}`}>
                <span className="ab-pillar__icon"><Icon name={p.icon} size={22} /></span>
                <strong>{p.title}</strong>
                <p>{p.text}</p>
                <span className="ab-pillar__link">{p.cta} <ArrowRight size={14} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Values ---------- */}
      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head section-head--center">
            <h2 id="values-title">How we work with every client</h2>
          </div>
          <div className="grid grid-3">
            {values.map((v) => (
              <div className="card value-card" key={v.title}>
                <span className="icon-tile icon-tile--accent"><Icon name={v.icon} size={22} /></span>
                <div><h3>{v.title}</h3><p>{v.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Who we work with ---------- */}
      <section className="section" aria-labelledby="aud-title">
        <div className="container">
          <div className="section-head section-head--center">
            <h2 id="aud-title">Built for businesses of every size</h2>
          </div>
          <ul className="ab-audience">
            {AUDIENCE.map((a) => (
              <li key={a.label}><span className="icon-tile icon-tile--sm"><Icon name={a.icon} size={18} /></span>{a.label}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="ab-cta-title">
        <div className="container">
          <div className="ab-cta">
            <div>
              <h2 id="ab-cta-title">Let’s talk about your business</h2>
              <p>Tell us what you’re trying to achieve. We’ll suggest the right service and explain the next steps — before you commit to anything.</p>
            </div>
            <div className="ab-cta__actions">
              <button type="button" className="btn btn--primary btn--lg" onClick={() => openConsultation()}>Talk to an Expert</button>
              <Link to="/contact" className="btn btn--secondary btn--lg">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
