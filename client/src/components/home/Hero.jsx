import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Check, FileText, LayoutDashboard, Package, Receipt, SendHorizontal, Sparkles, UserCheck, Users } from 'lucide-react';
import { useConsultation } from '../forms/ConsultationProvider.jsx';
import useOffscreenPause from '../../hooks/useOffscreenPause.js';

const POINTS = ['Written scope & quote first', 'Web, mobile & cloud engineering', 'Dedicated support after launch'];

// Coded illustration (sample operational view, not live client data).
function HeroVisual() {
  return (
    <div className="hero__visual" aria-hidden="true">
      <div className="hw">
        <div className="hw__bar"><i /><i /><i /><span>nexluit-workspace.app</span></div>
        <div className="hw__body">
          <div className="hw__side">
            {[Sparkles, LayoutDashboard, Users, Receipt, Package].map((I, i) => <span key={i} className={i ? '' : 'is-on'}><I size={16} /></span>)}
          </div>
          <div className="hw__main hw-chat">
            <p className="hw-chat__ask">How are sales this week, and which invoices need follow-up?</p>
            <div className="hw-chat__reply">
              <span className="hw-chat__bot"><Bot size={17} /></span>
              <div>
                <p>Weekly order summary ready. Three B2B accounts have pending GST invoices.</p>
                <div className="hw__chart">{[38, 54, 46, 68, 60, 82, 96].map((h, i) => <i key={h} style={{ '--h': `${h}%` }} />)}</div>
                <div className="hw-chat__task"><FileText size={15} /><span>3 payment reminders drafted</span><b>Review</b></div>
              </div>
            </div>
            <div className="hw-chat__field"><span>Ask about orders, stock or filings…</span><SendHorizontal size={16} /></div>
          </div>
        </div>
      </div>
      <div className="hw-chip hw-chip--2"><span><UserCheck size={17} /></span> Human approval on every action</div>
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
          <p className="hero__kicker">B2B Software Engineering &amp; Business Services</p>
          <h1 id="hero-title">Software engineered to <span className="text-gradient">run your business</span></h1>
          <p className="lead">
            Nexluit Services builds custom ERP, CRM, web and mobile applications with practical AI automation, offers ready-made platforms you can launch under your brand, and handles company registration and statutory compliance.
          </p>
          <div className="hero__ctas">
            <button type="button" className="btn btn--primary btn--lg" onClick={() => openConsultation({ name: 'Custom software development' })}>
              Request a Software Quote <ArrowRight size={18} aria-hidden="true" />
            </button>
            <Link to="/software" className="btn btn--secondary btn--lg">Explore Software Products</Link>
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
