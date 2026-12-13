// Homepage section: ready-made software products with live starting prices. Plans live on each product page.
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

// Product cards shared by the homepage and the software catalogue.
export function SoftwareCards({ products }) {
  return (
    <div className="grid grid-2">
      {products.map((p) => (
        <Link key={p.slug} to={`/software/${p.slug}`} className="card card--hover sw-card">
          <div className="sw-card__top">
            <span className="icon-tile sw-card__icon"><Icon name={p.icon} size={24} /></span>
            {Number.isFinite(startingPrice(p)) && <span className="sw-card__from">from <strong>{formatRupees(startingPrice(p))}</strong>/month</span>}
          </div>
          <h3>{p.name}</h3>
          <p className="muted">{p.shortDescription}</p>
          {p.highlights?.length > 0 && (
            <ul className="sw-checks">{p.highlights.slice(0, 4).map((h) => <li key={h}><CircleCheck size={16} aria-hidden="true" />{h}</li>)}</ul>
          )}
          <span className="link-arrow">View plans &amp; features <ArrowRight size={16} aria-hidden="true" /></span>
        </Link>
      ))}
    </div>
  );
}

// Shown after the products: for customers whose need does not match a ready-made platform.
function CustomBuildPanel() {
  const { openConsultation } = useConsultation();
  return (
    <div className="build-panel">
      <div>
        <h3>Need something different? We’ll build it for you.</h3>
        <p>Custom websites, web apps and mobile apps, designed around your business from the first screen.</p>
      </div>
      <div className="build-panel__actions">
        <button type="button" className="btn btn--white btn--lg" onClick={() => openConsultation({ name: 'Custom software development' })}>Discuss your project</button>
        <Link to="/custom-software-development" className="build-panel__link">How custom projects work <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}

export default function SoftwareShowcase() {
  const { data } = useFetch(getSoftwareList, [], { cacheKey: 'software-list' });
  const products = data || softwareProducts;

  return (
    <section className="section section--alt" id="software" aria-labelledby="sw-title">
      <div className="container">
        <SectionHead
          id="sw-title"
          title="Software you can launch under your brand"
          lead="Complete platforms on monthly or yearly plans. Hosting, updates and support are included, and we set everything up for you."
          action={<Link to="/software" className="btn btn--secondary">Compare all software</Link>}
        />
        {products.length > 0 && <SoftwareCards products={products} />}
        <CustomBuildPanel />
      </div>
    </section>
  );
}
