// Interactive product preview in the hero. Everything shown is sample data and is labelled as such.
import { useRef, useState } from 'react';
import { Bot, FileText, LayoutDashboard, Receipt, SendHorizontal, Sparkles, UserCheck } from 'lucide-react';

const TABS = [
  { key: 'erp', label: 'ERP', icon: LayoutDashboard },
  { key: 'ai', label: 'AI Automation', icon: Sparkles },
  { key: 'gst', label: 'GST Compliance', icon: Receipt },
];
const BARS = [38, 54, 46, 68, 60, 82, 96];
const Chart = () => <div className="hw__chart" aria-hidden="true">{BARS.map((h, i) => <i key={h} style={{ '--h': `${h}%`, '--i': i }} />)}</div>;
const Stats = ({ items }) => <dl className="hw__stats">{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
const Rows = ({ items }) => (
  <ul className="hw__rows">
    {items.map(([name, note, status, tone]) => <li key={name}><span><strong>{name}</strong><small>{note}</small></span><b data-tone={tone}>{status}</b></li>)}
  </ul>
);

const Erp = () => (
  <>
    <Stats items={[['Orders today', '48'], ['Low stock items', '6'], ['To collect', '₹2,40,000']]} />
    <Chart />
    <Rows items={[['Order #1042', 'Packed at main warehouse', 'Ready to ship', 'ok'], ['Purchase order #318', 'Raised from low stock', 'Needs approval', 'wait']]} />
  </>
);

const Ai = () => (
  <div className="hw-chat">
    <p className="hw-chat__ask">How are sales this week, and which invoices need follow-up?</p>
    <div className="hw-chat__reply">
      <span className="hw-chat__bot" aria-hidden="true"><Bot size={17} /></span>
      <div>
        <p>Weekly order summary ready. Three B2B accounts have pending GST invoices.</p>
        <div className="hw-chat__task"><FileText size={15} aria-hidden="true" /><span>3 payment reminders drafted</span><b>Review</b></div>
      </div>
    </div>
    <div className="hw-chat__field" aria-hidden="true"><span>Ask about orders, stock or filings…</span><SendHorizontal size={16} /></div>
  </div>
);

const Gst = () => (
  <>
    <Stats items={[['Tax on sales', '₹84,200'], ['Input credit', '₹61,700'], ['Net payable', '₹22,500']]} />
    <Rows items={[
      ['GSTR-1', 'Monthly sales return, due on the 11th', 'Filed', 'ok'],
      ['Input credit match', '2 supplier bills to check', 'In review', 'wait'],
      ['GSTR-3B', 'Monthly summary, due on the 20th', 'Needs approval', 'wait'],
    ]} />
  </>
);
const PANELS = { erp: Erp, ai: Ai, gst: Gst };

export default function HeroWorkspace() {
  const [active, setActive] = useState('erp');
  const refs = useRef({});

  // Arrow keys, Home and End move between tabs, as screen reader users expect.
  const onKeyDown = (e) => {
    const i = TABS.findIndex((t) => t.key === active);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const { key } = TABS[(next + TABS.length) % TABS.length];
    setActive(key);
    refs.current[key]?.focus();
  };

  return (
    <div className="hero__visual">
      <div className="hw">
        <div className="hw__bar"><i /><i /><i /><span>nexluit-workspace.app</span><em>Sample data</em></div>
        <div className="hw__tabs" role="tablist" aria-label="Product preview" onKeyDown={onKeyDown}>
          {TABS.map(({ key, label, icon: I }) => (
            <button
              key={key} ref={(el) => { refs.current[key] = el; }} type="button" role="tab" id={`hw-tab-${key}`} className={key === 'gst' ? 'is-comp' : undefined}
              aria-selected={active === key} aria-controls={`hw-panel-${key}`} tabIndex={active === key ? 0 : -1} onClick={() => setActive(key)}
            >
              <I size={15} aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
        {/* All panels share one grid cell, so the card keeps its height when the tab changes. */}
        <div className="hw__panels">
          {TABS.map(({ key }) => {
            const Panel = PANELS[key];
            return <div key={key} className={`hw__panel ${active === key ? 'is-on' : ''}`} role="tabpanel" id={`hw-panel-${key}`} aria-labelledby={`hw-tab-${key}`}><Panel /></div>;
          })}
        </div>
        <div className="hw__foot"><UserCheck size={16} aria-hidden="true" /> Human approval on every action</div>
      </div>
    </div>
  );
}
