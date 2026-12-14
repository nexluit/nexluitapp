import Seo from '../components/shared/Seo.jsx';
import PageHeroDark from '../components/shared/PageHeroDark.jsx';
import SectionHead from '../components/shared/SectionHead.jsx';
import FAQSection from '../components/shared/FAQSection.jsx';
import EnquiryPanel from '../components/forms/EnquiryPanel.jsx';
import MobileStickyCTA from '../components/layout/MobileStickyCTA.jsx';
import WhatsAppIcon from '../components/shared/WhatsAppIcon.jsx';
import Icon from '../utils/icons.jsx';
import { useSite } from '../context/SiteContext.jsx';
import { PAGES, waLink } from '../utils/siteContent.js';
import { HOSTING_SERVICE, hostingTypes, hostingSteps, hostingFaqs } from '../utils/hosting.js';
import { breadcrumbSchema, faqSchema } from '../utils/schema.js';

const CRUMBS = [{ label: 'Home', to: '/' }, { label: 'Website Hosting', to: PAGES.hosting.path }];

export default function WebsiteHosting() {
  const { settings } = useSite();
  const wa = settings?.contact?.whatsapp;
  return (
    <>
      <Seo {...PAGES.hosting} schema={[breadcrumbSchema(CRUMBS), faqSchema(hostingFaqs)]} />
      <PageHeroDark
        crumbs={[CRUMBS[0], { label: 'Website Hosting' }]}
        pill="Website Hosting Help"
        title={<>The right hosting, <span className="dk-hero__grad">without overpaying</span></>}
        lead="Tell us about your website and we will recommend a suitable plan, check whether a discount is available, and set everything up if you need it."
      >
        <div className="hero__ctas">
          <a href="#get-started" className="btn btn--glow btn--lg">Get a Free Recommendation</a>
          {wa && (
            <a href={waLink(wa, 'Hi Nexluit Services, I need hosting for my website. Please suggest a plan and any discount available.')} target="_blank" rel="noopener noreferrer" className="btn btn--outline-white btn--lg">
              <WhatsAppIcon size={18} /> Ask on WhatsApp
            </a>
          )}
        </div>
      </PageHeroDark>

      <section className="section" aria-labelledby="host-types-title">
        <div className="container">
          <SectionHead id="host-types-title" title="Which hosting suits you?" lead="A quick guide. Not sure? Send us your website and we will tell you." />
          <div className="grid grid-4">
            {hostingTypes.map((t) => (
              <article key={t.title} className="card service-card">
                <span className="icon-tile"><Icon name={t.icon} size={20} /></span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <p className="host-fit"><span>Best for</span>{t.fit}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="host-steps-title">
        <div className="container">
          <SectionHead id="host-steps-title" title="How it works" />
          <ol className="sw-steps">
            {hostingSteps.map((s, i) => <li key={s.title}><span className="sw-steps__num">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section" aria-label="Hosting questions">
        <div className="container home-faq">
          <FAQSection faqs={hostingFaqs} title="Hosting questions" id="host-faq" />
          <p className="host-note">Nexluit Services is independent of Hostinger. We may earn a commission when a client buys through our referral.</p>
        </div>
      </section>

      <EnquiryPanel
        id="host-quote-title"
        eyebrow="Website Hosting"
        title="Get a free hosting recommendation"
        lead="Share your website address, if you have one, and what the site should do. We will reply with a suitable plan and any discount you can use."
        service={HOSTING_SERVICE}
        initialDivision="technology"
        labels={{ message: 'About your website', placeholder: 'e.g. Online store with about 200 visitors a day, currently on another host.', submit: 'Get My Recommendation' }}
      />
      <MobileStickyCTA service={HOSTING_SERVICE} />
    </>
  );
}
