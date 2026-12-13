import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Cloud, LayoutDashboard, Package, Receipt, Settings, Smartphone, Users } from 'lucide-react';
import { useConsultation } from '../forms/ConsultationProvider.jsx';
import useOffscreenPause from '../../hooks/useOffscreenPause.js';

const POINTS = ['Web, mobile and cloud', 'Clear scope and quote first', 'Support after launch'];

// Coded illustration (no stock photos): an example business dashboard plus two platform chips.
function HeroVisual() {
  const rows = [
    { icon: Users, label: 'Leads & customers', w: '86%' },
    { icon: Receipt, label: 'GST invoices', w: '68%' },
    { icon: Package, label: 'Stock & orders', w: '52%' },
  ];
  return (
    <div className="hero__visual" aria-hidden="true">
      <div className="hw">
        <div className="hw__bar"><i /><i /><i /><span>your-business.app</span></div>
        <div className="hw__body">
          <div className="hw__side">
            {[LayoutDashboard, Users, Receipt, Package, Settings].map((I, i) => <span key={i} className={i ? '' : 'is-on'}><I size={16} /></span>)}
          </div>
          <div className="hw__main">
            <strong>Your whole business, one dashboard</strong>
            <div className="hw__chart">{[38, 54, 46, 68, 60, 82, 96].map((h, i) => <i key={h} style={{ '--h': `${h}%`, animationDelay: `${i * 70}ms` }} />)}</div>
            {rows.map(({ icon: I, label, w }) => (
              <div className="hw__row" key={label}>
                <span className="hw__row-icon"><I size={15} /></span>
                <span className="hw__row-label">{label}</span>
                <span className="hw__meter"><i style={{ '--w': w }} /></span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hw-chip hw-chip--1"><span><Smartphone size={17} /></span> Android &amp; iOS app</div>
      <div className="hw-chip hw-chip--2"><span><Cloud size={17} /></span> Hosted in the cloud</div>
    </div>
  );
}

export default function Hero() {
  const { openConsultation } = useConsultation();
  const ref = useRef(null);
  useOffscreenPause(ref);
  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">Custom software development company</p>
          <h1 id="hero-title">Custom software that <span className="text-gradient">runs your business</span></h1>
          <p className="lead">Launch one of our ready-made platforms for MLM, online marketplaces, solar vendors or e-learning, or let us build software around the way you work.</p>
          <div className="hero__ctas">
            <button type="button" className="btn btn--primary btn--lg" onClick={() => openConsultation({ name: 'Custom software development' })}>Get a free quote <ArrowRight size={18} aria-hidden="true" /></button>
            <Link to="/software" className="btn btn--secondary btn--lg">See our software</Link>
          </div>
          <ul className="hero__points">
            {POINTS.map((p) => <li key={p}><Check size={16} aria-hidden="true" />{p}</li>)}
          </ul>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
