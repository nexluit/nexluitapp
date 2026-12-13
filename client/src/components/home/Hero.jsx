import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Check, FileText, LayoutDashboard, Package, Receipt, SendHorizontal, Sparkles, UserCheck, Users } from 'lucide-react';
import { useConsultation } from '../forms/ConsultationProvider.jsx';
import useOffscreenPause from '../../hooks/useOffscreenPause.js';

const POINTS = ['Web, mobile and cloud', 'Clear scope and quote first', 'Support after launch'];

// Coded illustration (no stock photos): business software with an AI assistant answering a question. Sample data.
function HeroVisual() {
  return (
    <div className="hero__visual" aria-hidden="true">
      <div className="hw">
        <div className="hw__bar"><i /><i /><i /><span>your-business.app</span></div>
        <div className="hw__body">
          <div className="hw__side">
            {[Sparkles, LayoutDashboard, Users, Receipt, Package].map((I, i) => <span key={i} className={i ? '' : 'is-on'}><I size={16} /></span>)}
          </div>
          <div className="hw__main hw-chat">
            <p className="hw-chat__ask">How are sales this week, and who has not paid?</p>
            <div className="hw-chat__reply">
              <span className="hw-chat__bot"><Bot size={17} /></span>
              <div>
                <p>Sales are up on last week. Three customers have overdue invoices.</p>
                <div className="hw__chart">{[38, 54, 46, 68, 60, 82, 96].map((h, i) => <i key={h} style={{ '--h': `${h}%`, animationDelay: `${i * 70}ms` }} />)}</div>
                <div className="hw-chat__task"><FileText size={15} /><span>3 payment reminders drafted</span><b>Review</b></div>
              </div>
            </div>
            <div className="hw-chat__field"><span>Ask about your business</span><SendHorizontal size={16} /></div>
          </div>
        </div>
      </div>
      <div className="hw-chip hw-chip--2"><span><UserCheck size={17} /></span> You approve before it sends</div>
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
          <p className="hero__kicker">Custom software and AI development</p>
          <h1 id="hero-title">AI-powered software that <span className="text-gradient">runs your business</span></h1>
          <p className="lead">We build custom software around the way you work, with AI that answers customers, reads documents and spots what needs attention. Or launch one of our ready-made platforms.</p>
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
