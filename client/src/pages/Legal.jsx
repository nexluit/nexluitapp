import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import PageHeroDark from '../components/shared/PageHeroDark.jsx';
import Icon from '../utils/icons.jsx';
import { useConsultation } from '../components/forms/ConsultationProvider.jsx';


// Template legal pages. IMPORTANT: have these reviewed by a lawyer before going live.
const pages = {
  'privacy-policy': {
    title: 'Privacy Policy',
    icon: 'ShieldCheck',
    summary: 'How Nexluit Services collects, uses and protects the information you share with us.',
    body: [
      ['Information we collect', 'When you submit a form on this website we collect the details you provide, such as your name, phone number, email address, city and message, along with the page you submitted it from.'],
      ['Visitor statistics', 'We count visits to understand how people find and use this website. For this we store a random ID in your browser and record the pages viewed, the website or campaign you came from, your device type and your approximate city and country. These statistics do not include your name, contact details or IP address, are not shared with advertisers, and are deleted after 12 months. After that we keep only monthly totals, which contain no visitor IDs. We do not count visits from browsers that send a “Do Not Track” or “Global Privacy Control” signal. You can remove the ID at any time by clearing this site’s data in your browser.'],
      ['How we use it', 'We use this information to respond to your enquiry, provide the services you request, and send updates you have subscribed to. We do not sell your personal information.'],
      ['Sharing', 'We may share information with government portals, authorities or professionals only as required to deliver the service you have asked for, or where required by law.'],
      ['Data security & handling', 'We apply reasonable technical and organisational safeguards (HTTPS encryption, role-based access, server-side input validation and access logging) to protect enquiry and operational records. Client business and compliance documents shared for service delivery are used solely for the agreed engagement.'],
      ['Your choices', `You can request access, correction, export or deletion of your personal information, or unsubscribe from emails at any time, by writing to us through the Contact page.`],
      ['Updates', 'We may update this policy from time to time. The latest version will always be available on this page.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    icon: 'ScrollText',
    summary: 'The terms that apply when you use this website and the services of Nexluit Services.',
    body: [
      ['Use of the website', 'The content on this website is for general information. It is not legal, tax or financial advice for your specific situation.'],
      ['Services', 'The scope, fees and timelines for any service are confirmed with you before work begins. Government fees and approvals are decided by the respective authorities.'],
      ['No guarantee of approval', 'Nexluit Services prepares and submits applications on your behalf but cannot guarantee approval by any government authority or third party.'],
      ['Your responsibilities', 'You agree to provide accurate and complete information and documents.'],
      ['Custom software service agreements', 'Custom software projects are governed by a written Scope of Work (SoW) and service agreement confirming deliverables, milestone schedule, acceptance criteria, payment milestones, source-code / IP ownership terms and post-launch maintenance or support terms before development begins.'],
      ['Software subscriptions', 'Software plans (Basic, Advanced, Pro and similar) are billed in advance for each monthly or yearly cycle, together with a one-time setup fee on the first payment. Subscriptions paid online renew automatically through our payment partner, Razorpay, until cancelled. You may cancel at any time before your next renewal date by writing to us; access continues until the end of the cycle already paid for. Plan limits (such as users, members or products) apply as described on the pricing page. The software is licensed for use by your business during the subscription and is not sold; source code is provided only under a separate written licence. You are responsible for the data you store and for using the software lawfully — in particular, MLM / direct-selling software must be used only by businesses complying with the Consumer Protection (Direct Selling) Rules, 2021, and never for pyramid or money-circulation schemes. We may change plan prices with at least 30 days’ notice before your next renewal.'],
      ['Intellectual property', 'Website content, design and logos belong to Nexluit Services unless stated otherwise.'],
      ['Governing law', 'These terms are governed by the laws of India.'],
    ],
  },
  'refund-policy': {
    title: 'Refund Policy',
    icon: 'RefreshCw',
    summary: 'When refunds apply and how to request one.',
    body: [
      ['Overview', 'The scope and fees for every service are confirmed with you before work begins. Refund requests are reviewed individually, taking into account the work already completed on your order.'],
      ['Government fees', 'Government fees and third-party charges paid on your behalf are generally not refundable once paid.'],
      ['Software subscriptions', 'The one-time setup fee is not refundable once setup work has started. Subscription fees are charged at the start of each billing cycle and are not refunded for a cycle that has already begun, including partly used months or years. If you cancel, you will not be charged for later cycles. If you were charged twice or charged after a cancellation request made before the renewal date, write to us and we will refund the extra amount to the original payment method, usually within 5–7 working days.'],
      ['How to request', `Write to us through the Contact page with your name, phone number and order details. We will respond with the outcome of your request.`],
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    icon: 'Scale',
    summary: 'Important information about the nature of our services and the content on this website.',
    body: [
      ['Not a government body', 'Nexluit Services is a private professional services provider. We are not affiliated with or endorsed by any government department.'],
      ['General information', 'Information on this website is general guidance and may change with new laws and notifications. Please consult a professional for advice on your specific situation.'],
      ['No guarantee', 'Approvals, registrations and timelines depend on the respective authorities and the documents provided.'],
    ],
  },
};

const ORDER = [
  ['privacy-policy', 'Privacy Policy'], ['terms', 'Terms of Use'], ['refund-policy', 'Refund Policy'], ['disclaimer', 'Disclaimer'],
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Highlights the section currently in view.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    setActive(ids[0]);
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-110px 0px -60% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

export default function Legal({ page }) {
  const p = pages[page];
  const { openConsultation } = useConsultation();
  const sections = p.body.map(([h]) => ({ id: `sec-${slug(h)}`, label: h }));
  const active = useActiveSection(sections.map((s) => s.id));

  return (
    <div className="legal-page">
      <Seo title={p.title} description={`${p.title} of Nexluit Services. ${p.summary}`} path={`/${page}`} />
      <PageHeroDark
        narrow
        crumbs={[{ label: 'Home', to: '/' }, { label: p.title }]}
        icon={p.icon}
        title={p.title}
        lead={p.summary}
      >
        <nav className="lg-tabs" aria-label="Policies">
          {ORDER.map(([key, label]) => (
            <Link key={key} to={`/${key}`} aria-current={key === page ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
      </PageHeroDark>

      <section className="section lg-main">
        <div className="container lg-grid">
          <aside className="lg-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
                    <span>{String(i + 1).padStart(2, '0')}</span>{s.label}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <article className="lg-doc">
            {p.body.map(([h, t], i) => (
              <section key={h} id={sections[i].id} className="lg-sec">
                <span className="lg-sec__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2>{h}</h2>
                  <p>{t}</p>
                </div>
              </section>
            ))}

            <div className="lg-help">
              <div>
                <h2>Questions about this policy?</h2>
                <p>Our team is happy to explain how it applies to you.</p>
              </div>
              <div className="lg-help__actions">
                <Link to="/contact" className="btn btn--primary"><Mail size={16} aria-hidden="true" /> Contact us</Link>
                <button type="button" className="btn btn--secondary" onClick={() => openConsultation()}><MessageCircle size={16} aria-hidden="true" /> Talk to an Expert</button>
              </div>
            </div>

            <div className="lg-more">
              <h3>Other policies</h3>
              <div className="lg-more__grid">
                {ORDER.filter(([key]) => key !== page).map(([key, label]) => (
                  <Link key={key} to={`/${key}`} className="lg-more__card">
                    <span className="icon-tile icon-tile--sm"><Icon name={pages[key].icon} size={18} /></span>
                    <span>{label}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
