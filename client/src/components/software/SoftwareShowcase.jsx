// Homepage & catalogue section: ready-made software products with selective dark showcase framing.
import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck } from 'lucide-react';
import Icon from '../../utils/icons.jsx';
import SectionHead from '../shared/SectionHead.jsx';
import useFetch from '../../hooks/useFetch.js';
import { getSoftwareList } from '../../api/index.js';
import { formatRupees } from '../../utils/software.js';
import { softwareProducts } from '../../utils/siteContent.js';
import { useConsultation } from '../forms/ConsultationProvider.jsx';

const startingPrice = (p) => Math.min(...(p.plans || []).map((x) => x.monthlyPrice).filter((n) => n > 0));

export function SoftwareCards({ products }) {
  const { openConsultation } = useConsultation();
  return (
    <div className="grid grid-2 sw-cards">
      {products.map((p) => (
        <article key={p.slug} className="card card--hover sw-card">
          <div className="sw-card__top">
            <span className="icon-tile sw-card__icon"><Icon name={p.icon} size={22} /></span>
            {Number.isFinite(startingPrice(p))
              ? <span className="sw-card__from">from <strong>{formatRupees(startingPrice(p))}</strong>/month</span>
              : <span className="badge">Demo &amp; Quote</span>}
          </div>
          {/* The title link covers the whole card; the two buttons sit above it. */}
          <h3><Link to={`/software/${p.slug}`}>{p.name} <ArrowRight size={17} aria-hidden="true" /></Link></h3>
          <p className="muted">{p.shortDescription}</p>
          {p.highlights?.length > 0 && (
            <ul className="sw-checks">{p.highlights.slice(0, 3).map((h) => <li key={h}><CircleCheck size={16} aria-hidden="true" />{h}</li>)}</ul>
          )}
          <div className="sw-card__actions">
            {p.demoUrl
              ? <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary" aria-label={`Live demo of ${p.name} (opens in a new tab)`}>Live Demo</a>
              : <button type="button" className="btn btn--primary" aria-label={`Live demo of ${p.name}`} onClick={() => openConsultation({ name: `${p.name} – Live Demo` })}>Live Demo</button>}
            <button type="button" className="btn btn--secondary" aria-label={`Request quote for ${p.name}`} onClick={() => openConsultation({ slug: p.slug, name: `${p.name} – Demo / Quote` })}>Request Quote</button>
          </div>
        </article>
      ))}
    </div>
  );
}

function CustomBuildPanel() {
  const { openConsultation } = useConsultation();
  return (
    <div className="build-panel">
      <div>
        <h3>Need custom architecture instead of a ready-made platform?</h3>
        <p>We scope, design and engineer web portals, ERPs, CRMs and mobile apps tailored to your exact operational rules.</p>
      </div>
      <div className="build-panel__actions">
        <button type="button" className="btn btn--white btn--lg" onClick={() => openConsultation({ name: 'Custom software development' })}>Discuss your project</button>
        <Link to="/software-development" className="build-panel__link">Explore custom development <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}

export default function SoftwareShowcase({ dark = true }) {
  const { data } = useFetch(getSoftwareList, [], { cacheKey: 'software-list' });
  const products = data?.length ? data : softwareProducts;

  return (
    <section className={`section ${dark ? 'section--dark' : 'section--alt'}`} id="software" aria-labelledby="sw-title">
      <div className="container">
        <SectionHead
          id="sw-title"
          eyebrow="Ready-Made Platforms"
          title="Software products you can deploy under your brand"
          lead="Production-ready B2B platforms configured to your domain, branding and workflows — backed by managed hosting and technical support."
          action={<Link to="/pricing" className={`btn ${dark ? 'btn--outline-white' : 'btn--secondary'}`}>See plans and pricing</Link>}
        />
        {products.length > 0 && <SoftwareCards products={products} />}
        <CustomBuildPanel />
      </div>
    </section>
  );
}
