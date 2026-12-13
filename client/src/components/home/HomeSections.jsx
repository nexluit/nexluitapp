// Structured homepage sections aligned with Nexluit's two B2B divisions.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Check, Star } from 'lucide-react';
import Icon from '../../utils/icons.jsx';
import SectionHead from '../shared/SectionHead.jsx';
import FAQSection from '../shared/FAQSection.jsx';
import ConsultationForm from '../forms/ConsultationForm.jsx';
import {
  DIVISIONS, INDUSTRIES, ENGINEERING_BLUEPRINTS,
  softwareFaqs, softwareProcess, softwareSolutions, softwareValues,
} from '../../utils/siteContent.js';
import { assetUrl } from '../../utils/format.js';

const COMPLIANCE_FAQS = [
  {
    question: 'What business registration and compliance services does Nexluit handle?',
    answer: 'Our Business Registration & Compliance division handles Private Limited, LLP, OPC, Partnership, Proprietorship and NGO registrations, GST registration and returns, Income Tax and TDS filings, MCA/ROC annual compliance, Startup India (DPIIT), MSME/Udyam, FSSAI, IEC and ISO certifications.',
  },
  {
    question: 'Is Nexluit Services a government department or portal?',
    answer: 'No. Nexluit Services is a private professional services provider. Government fees, processing timelines and final approvals are determined solely by the respective statutory authorities.',
  },
  {
    question: 'Do we get a document checklist and fee breakdown before starting?',
    answer: 'Yes. Before preparing any application or filing, our team shares the complete document checklist and clear fee quotation for your approval.',
  },
  {
    question: 'Can one team handle both our company incorporation and software build?',
    answer: 'Yes. Many founders engage our Compliance division for company/GST/Startup India setup while our Technology division scopes and builds their website, CRM or software platform.',
  },
];

export function DivisionsSection() {
  return (
    <section className="section section--alt" aria-labelledby="divisions-title">
      <div className="container">
        <SectionHead
          id="divisions-title"
          eyebrow="Two Focused Divisions"
          title="Technology engineering and business compliance under one roof"
          lead="Clear separation between software product engineering and statutory professional services — each handled by dedicated specialists."
          center
        />
        <div className="div-grid">
          {DIVISIONS.map((d) => (
            <article key={d.key} className={`div-card ${d.key === 'technology' ? 'div-card--tech' : 'div-card--comp'}`}>
              <div className="div-card__head">
                <span className={`icon-tile ${d.key === 'compliance' ? 'icon-tile--accent' : ''}`}>
                  <Icon name={d.icon} size={22} />
                </span>
                <div>
                  <span className="div-card__tag">{d.tag}</span>
                  <h3>{d.title}</h3>
                  <p>{d.description}</p>
                </div>
              </div>
              <ul className="div-card__list">
                {d.items.map((item) => (
                  <li key={item}><Check size={15} aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
              <div className="div-card__actions">
                <Link to={d.primaryCta.to} className="btn btn--primary">{d.primaryCta.label}</Link>
                <Link to={d.secondaryCta.to} className="btn btn--secondary">{d.secondaryCta.label}</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SolutionGrid() {
  return (
    <div className="sol-grid">
      {softwareSolutions.map((s) => (
        <Link key={s.title} to={s.to} className="sol">
          <span className="icon-tile"><Icon name={s.icon} size={22} /></span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </Link>
      ))}
    </div>
  );
}

export function ProcessSteps() {
  return (
    <ol className="flow">
      {softwareProcess.map((s, i) => (
        <li key={s.title}>
          <span className="flow__num">{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function CustomSoftwareSection() {
  return (
    <section className="section" aria-labelledby="custom-title" id="custom-software">
      <div className="container">
        <SectionHead
          id="custom-title"
          eyebrow="Custom Software Development"
          title="Tailored business software built around your workflow"
          lead="When spreadsheets and generic SaaS tools slow your team down, we engineer the exact system your operations need."
          action={<Link to="/software-development" className="btn btn--secondary">Explore custom software</Link>}
        />
        <SolutionGrid />
      </div>
    </section>
  );
}

export function IndustrySolutionsSection() {
  return (
    <section className="section" aria-labelledby="industry-title">
      <div className="container">
        <SectionHead
          id="industry-title"
          eyebrow="Industry Solutions"
          title="Workflows built for real operational sectors"
          lead="Domain-specific platforms and custom modules designed for Indian and international B2B teams."
        />
        <div className="ind-grid">
          {INDUSTRIES.map((ind) => (
            <Link key={ind.title} to={ind.to} className="card card--hover ind-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <span className="icon-tile"><Icon name={ind.icon} size={22} /></span>
              <h3>{ind.title}</h3>
              <p>{ind.text}</p>
              <span className="link-arrow">Explore solution <ArrowRight size={15} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioPreviewSection() {
  return (
    <section className="section section--alt" aria-labelledby="portfolio-preview-title">
      <div className="container">
        <SectionHead
          id="portfolio-preview-title"
          eyebrow="Platform Architecture"
          title="Solution blueprints we deploy and customize"
          lead="Review the core architectures powering our ready-made platforms and custom software engagements."
          action={<Link to="/portfolio" className="btn btn--secondary">View full portfolio</Link>}
        />
        <div className="pf-grid">
          {ENGINEERING_BLUEPRINTS.slice(0, 4).map((b) => (
            <article key={b.slug} className="pf-card">
              <div className="pf-card__meta">
                <span className="badge">{b.category}</span>
                <Link to={b.to} className="link-arrow">View platform <ArrowRight size={14} aria-hidden="true" /></Link>
              </div>
              <h3>{b.title}</h3>
              <p><strong>Challenge:</strong> {b.problem}</p>
              <p><strong>Architecture:</strong> {b.solution}</p>
              <ul className="pf-tags">
                {b.stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section section--navy" aria-labelledby="flow-title">
      <div className="container">
        <SectionHead id="flow-title" eyebrow="Delivery Methodology" title="How your software gets built" lead="Five structured stages with milestone demos and written sign-off before every major step." />
        <ProcessSteps />
      </div>
    </section>
  );
}

export function WhyNexluit() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container why">
        <div className="why__intro">
          <div className="eyebrow">Why Nexluit</div>
          <h2 id="why-title">Accountable engineering from discovery to support</h2>
          <p className="lead">One technical team owns scoping, design, deployment and post-launch maintenance — with clear documentation throughout.</p>
          <Link to="/about" className="link-arrow">About Nexluit Services <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul className="why__list">
          {softwareValues.map((v) => (
            <li key={v.title}>
              <Icon name={v.icon} size={22} />
              <div><h3>{v.title}</h3><p>{v.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ComplianceDivisionSection() {
  const groups = [
    { title: 'Company & Startup Registration', desc: 'Private Limited, LLP, OPC, Partnership, NGO/Section 8, MSME/Udyam & Startup India.', to: '/services/business-registration', icon: 'Building2' },
    { title: 'GST & Income Tax Services', desc: 'GST registration, monthly/quarterly returns, ITR filing, TDS & notice replies.', to: '/services/gst-income-tax', icon: 'Receipt' },
    { title: 'MCA / ROC & Payroll', desc: 'Annual ROC filings (AOC-4, MGT-7), director/office changes, PF & ESIC.', to: '/services/mca-roc-compliance', icon: 'ClipboardCheck' },
    { title: 'FSSAI, IEC & ISO Certification', desc: 'Food licences, Import Export Code and ISO certification documentation support.', to: '/services/fssai-import-export', icon: 'ShieldCheck' },
  ];
  return (
    <section className="section section--alt" aria-labelledby="compliance-div-title">
      <div className="container">
        <SectionHead
          id="compliance-div-title"
          eyebrow="Business Registration & Compliance"
          title="Keep your legal entity, tax filings and licences in order"
          lead="Dedicated support for startups, companies and NGOs — separate from our software engineering workflows."
          action={<Link to="/compliance-calendar" className="btn btn--secondary"><CalendarCheck size={16} aria-hidden="true" /> Statutory Compliance Calendar</Link>}
        />
        <div className="grid grid-4">
          {groups.map((g) => (
            <Link key={g.title} to={g.to} className="card card--hover service-card">
              <span className="icon-tile icon-tile--accent"><Icon name={g.icon} size={20} /></span>
              <h3>{g.title}</h3>
              <p>{g.desc}</p>
              <span className="link-arrow">Explore services <ArrowRight size={14} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Hidden entirely when there are no real, published testimonials.
export function Testimonials({ items }) {
  if (!items?.length) return null;
  return (
    <section className="section" aria-labelledby="t-title">
      <div className="container">
        <SectionHead id="t-title" eyebrow="Client Feedback" title="What our clients say" />
        <div className="grid grid-3">
          {items.map((t) => (
            <figure className="card testimonial" key={t._id} style={{ margin: 0 }}>
              {t.rating ? <div className="testimonial__stars" role="img" aria-label={`${t.rating} out of 5`}>{Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div> : null}
              <blockquote>“{t.text}”</blockquote>
              <figcaption className="testimonial__who">
                {t.photo && <img src={assetUrl(t.photo)} alt="" loading="lazy" width="44" height="44" />}
                <div><strong>{t.name}</strong><div className="muted small">{[t.company, t.serviceName].filter(Boolean).join(' · ')}</div></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export const HOME_FAQS = softwareFaqs.slice(0, 6);
export function HomeFaqs() {
  const [tab, setTab] = useState('software');
  const activeFaqs = tab === 'software' ? HOME_FAQS : COMPLIANCE_FAQS;
  return (
    <section className="section" aria-label="Frequently asked questions">
      <div className="container home-faq">
        <h2>Common questions</h2>
        <div className="faq-tabs" role="group" aria-label="FAQ category">
          <button type="button" className="chip" aria-pressed={tab === 'software'} onClick={() => setTab('software')}>Software &amp; AI</button>
          <button type="button" className="chip" aria-pressed={tab === 'compliance'} onClick={() => setTab('compliance')}>Registration &amp; Compliance</button>
        </div>
        <FAQSection faqs={activeFaqs} id="home-faq" />
        <Link to="/faq" className="link-arrow">See all FAQs <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function ConsultationCTA() {
  return (
    <section className="section" id="get-started" aria-labelledby="consult-title" style={{ scrollMarginTop: 96 }}>
      <div className="container">
        <div className="consult">
          <div>
            <div className="eyebrow" style={{ color: '#93c5fd' }}>Start a Conversation</div>
            <h2 id="consult-title">Tell us what you need to build or register</h2>
            <p className="lead">
              Choose your department on the form. Our software team responds with a written scope &amp; demo plan; our compliance desk shares a clear document checklist &amp; fee quote.
            </p>
          </div>
          <div className="card" data-hide-sticky>
            <ConsultationForm compact showDivisionTabs />
          </div>
        </div>
      </div>
    </section>
  );
}
