// "What AI does in your software": pick a job on the left, see an example on the right. Used on the homepage and /software.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, UserCheck } from 'lucide-react';
import Icon from '../../utils/icons.jsx';
import SectionHead from '../shared/SectionHead.jsx';
import { aiUses } from '../../utils/siteContent.js';

export default function AiShowcase() {
  const [active, setActive] = useState(aiUses[0].key);
  const use = aiUses.find((u) => u.key === active);

  return (
    <section className="section" id="ai" aria-labelledby="ai-title">
      <div className="container">
        <SectionHead id="ai-title" title="AI that does real work in your software" lead="We build AI into the jobs that take your team the most time, using your own data." />
        <div className="ai">
          <div className="ai__tabs" role="group" aria-label="Choose a job for AI">
            {aiUses.map((u) => (
              <button key={u.key} type="button" aria-pressed={u.key === active} aria-controls="ai-panel" onClick={() => setActive(u.key)}>
                <Icon name={u.icon} size={20} />{u.tab}
              </button>
            ))}
          </div>
          <div className="ai__panel" id="ai-panel" aria-live="polite">
            <div className="ai__copy">
              <h3>{use.title}</h3>
              <p>{use.text}</p>
              <Link to={use.to} className="link-arrow">How it works <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="ai__demo" key={use.key}>
              <div className="ai__in"><small>{use.input.label}</small><p>{use.input.text}</p></div>
              <ArrowDown className="ai__arrow" size={20} aria-hidden="true" />
              <div className="ai__out">
                <small>{use.output.label}</small>
                <dl>{use.output.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
              <span className="ai__note">Example for illustration</span>
            </div>
          </div>
        </div>
        <p className="ai__control"><UserCheck size={18} aria-hidden="true" /> Your team stays in control: you decide what AI can do alone and what needs approval.</p>
      </div>
    </section>
  );
}
