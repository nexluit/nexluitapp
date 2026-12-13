// Smaller homepage sections grouped in one file for easy navigation.
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import Icon from '../../utils/icons.jsx';
import SectionHead from '../shared/SectionHead.jsx';
import FAQSection from '../shared/FAQSection.jsx';
import ConsultationForm from '../forms/ConsultationForm.jsx';
import { softwareFaqs, softwareProcess, softwareSolutions, softwareValues } from '../../utils/siteContent.js';
import { assetUrl } from '../../utils/format.js';

// Custom software types. Also used by the /custom-software-development page.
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
          title="Custom software, built around your workflow"
          lead="When spreadsheets and off-the-shelf tools stop keeping up, we build the system your team actually needs."
          action={<Link to="/custom-software-development" className="btn btn--secondary">Custom software development</Link>}
        />
        <SolutionGrid />
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section section--navy" aria-labelledby="flow-title">
      <div className="container">
        <SectionHead id="flow-title" title="How your software gets built" lead="Five steps, with your approval before each big decision." />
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
          <h2 id="why-title">Why businesses choose us for software</h2>
          <p className="lead">You deal with one accountable team, from the first call to years after launch.</p>
          <Link to="/about" className="link-arrow">About our company <ArrowRight size={16} aria-hidden="true" /></Link>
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

// Hidden entirely when there are no real, published testimonials.
export function Testimonials({ items }) {
  if (!items?.length) return null;
  return (
    <section className="section section--alt" aria-labelledby="t-title">
      <div className="container">
        <SectionHead id="t-title" title="What our clients say" />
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

export function ConsultationCTA() {
  return (
    <section className="section" aria-labelledby="consult-title">
      <div className="container">
        <div className="consult">
          <div>
            <h2 id="consult-title">Tell us what you want to build</h2>
            <p className="lead">Describe your idea in a few lines. We will call you back, suggest a ready-made platform or a custom build, and share a clear quote before you commit.</p>
          </div>
          <div className="card" data-hide-sticky><ConsultationForm compact /></div>
        </div>
      </div>
    </section>
  );
}

// The questions are part of the site copy, so this section never waits for the API.
export const HOME_FAQS = softwareFaqs.slice(0, 6);
export function HomeFaqs() {
  return (
    <section className="section" aria-label="Software questions">
      <div className="container home-faq">
        <FAQSection faqs={HOME_FAQS} title="Questions about our software" id="home-faq" />
        <Link to="/faq" className="link-arrow">See all FAQs <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
