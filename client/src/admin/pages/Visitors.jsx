import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RefreshCw, Users, MousePointerClick, FileText, Globe, CalendarDays } from 'lucide-react';
import { admin } from '../../api/index.js';
import { PageHead } from '../components/AdminUI.jsx';
import { EmptyState, ErrorState, PageLoader } from '../../components/ui/States.jsx';
import { formatDate, formatDateTime } from '../../utils/format.js';

const RANGES = [['1', 'Today'], ['7', 'Last 7 days'], ['30', 'Last 30 days'], ['90', 'Last 90 days'], ['all', 'Life time']];
// Dates in India time as YYYY-MM-DD, the format date inputs use.
const isoDay = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
const num = (n) => Number(n || 0).toLocaleString('en-IN');
const regionNames = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames(['en'], { type: 'region' }) : null;
const countryName = (code) => { if (!code) return 'Unknown'; try { return regionNames?.of(code) || code; } catch { return code; } };
const place = (v) => (v.city ? `${v.city}, ${countryName(v.country)}` : countryName(v.country));

// "2026-12" -> "Dec 2026"; "2026-12-08" -> "8 Dec"; "2026-12-08T14" -> "2 pm"
const pointLabel = (key) => {
  if (key.includes('T')) { const h = Number(key.slice(11)); return `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`; }
  if (key.length === 7) return new Date(`${key}-15T12:00:00Z`).toLocaleDateString('en-IN', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  return new Date(`${key}T12:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
};
// Rounds the axis up to a clean, evenly divisible number.
const axisMax = (n) => { if (n <= 4) return 4; const p = 10 ** Math.floor(Math.log10(n)); return [1, 2, 4, 6, 8, 10].map((m) => m * p).find((m) => m >= n); };

function Delta({ now, before }) {
  if (before === undefined) return null;
  if (!before) return <span className="hint">none in the previous period</span>;
  const pct = Math.round(((now - before) / before) * 100);
  return <span className="hint">{pct > 0 ? '▲ +' : pct < 0 ? '▼ ' : ''}{pct}% vs previous period</span>;
}

function VisitorChart({ points, unit }) {
  const [active, setActive] = useState(null);
  const max = axisMax(Math.max(...points.map((p) => p.visitors)));
  const every = Math.ceil(points.length / 7);
  const p = points[active];
  return (
    <div className="v-chart" onPointerLeave={() => setActive(null)}>
      <div className="v-chart__plot">
        {[1, 0.5, 0].map((f) => <div key={f} className="v-chart__grid" style={{ bottom: `${f * 100}%` }}><span>{num(max * f)}</span></div>)}
        <div className="v-chart__cols">
          {points.map((d, i) => (
            <div key={d.key} className="v-chart__col" data-active={i === active} onPointerEnter={() => setActive(i)} onPointerDown={() => setActive(i)}>
              {d.visitors > 0 && <i style={{ height: `${(d.visitors / max) * 100}%` }} />}
              {i % every === 0 && <span className="v-chart__x" data-alt={(i / every) % 2 === 1}>{pointLabel(d.key)}</span>}
            </div>
          ))}
        </div>
        {p && (
          <div className="v-chart__tip" style={{ left: `clamp(70px, ${((active + 0.5) / points.length) * 100}%, calc(100% - 70px))` }}>
            <strong>{num(p.visitors)} {p.visitors === 1 ? 'visitor' : 'visitors'}</strong>
            <span>{num(p.views)} page views · {pointLabel(p.key)}</span>
          </div>
        )}
      </div>
      <details className="small">
        <summary>Show as table</summary>
        <div className="a-table-wrap" style={{ maxHeight: 280, overflowY: 'auto' }}>
          <table className="a-table">
            <thead><tr><th>{{ hour: 'Hour', day: 'Date', month: 'Month' }[unit]}</th><th>Visitors</th><th>Page views</th></tr></thead>
            <tbody>{points.map((d) => <tr key={d.key}><td>{pointLabel(d.key)}</td><td>{num(d.visitors)}</td><td>{num(d.views)}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

// rows: [{ label, hint?, count }]
function BarList({ title, unit = 'Visits', rows, total, empty = 'No data for this period.' }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <div className="panel">
      <div className="panel__head"><h2>{title}</h2><span className="hint">{unit}</span></div>
      <div className="panel__body">
        {!rows.length ? <p className="muted small" style={{ margin: 0 }}>{empty}</p> : (
          <ul className="v-bars">
            {rows.map((r) => (
              <li key={`${r.label}|${r.hint || ''}`} title={total ? `${Math.round((r.count / total) * 100)}% of ${unit.toLowerCase()}` : undefined}>
                <span className="v-bars__label">{r.label}{r.hint && <small>{r.hint}</small>}</span>
                <strong>{num(r.count)}</strong>
                <span className="v-bars__track"><i style={{ width: `${(r.count / max) * 100}%` }} /></span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Visitors() {
  // The period lives in the address, so it survives a refresh: ?range=7, ?range=all or ?from=...&to=...
  const [params, setParams] = useSearchParams();
  const from = params.get('from') || '';
  const to = params.get('to') || '';
  const custom = Boolean(from && to);
  const range = custom ? 'custom' : RANGES.some(([r]) => r === params.get('range')) ? params.get('range') : '7';
  const [picking, setPicking] = useState(custom);
  const [dates, setDates] = useState({ from, to });
  const today = isoDay(Date.now());
  const [tick, setTick] = useState(0);
  const [{ data, loading, error }, setState] = useState({ data: null, loading: true, error: '' });

  useEffect(() => {
    let current = true;
    setState((s) => ({ ...s, loading: true, error: '' }));
    admin.visitors(custom ? { from, to } : range === 'all' ? { range } : { days: range })
      .then((d) => current && setState({ data: d, loading: false, error: '' }))
      .catch((e) => current && setState((s) => ({ ...s, loading: false, error: e.message })));
    return () => { current = false; };
  }, [range, from, to, tick]); // eslint-disable-line react-hooks/exhaustive-deps
  const reload = () => setTick((t) => t + 1);

  const choose = (r) => { setPicking(false); setParams({ range: r }); };
  const openPicker = () => { setDates(custom ? { from, to } : { from: data?.from && data.mode !== 'all' ? isoDay(data.from) : today, to: today }); setPicking(true); };
  const apply = (e) => { e.preventDefault(); if (dates.from === from && dates.to === to) reload(); else setParams(dates); };
  // Keeps the date fields in step with the browser's back and forward buttons.
  useEffect(() => { setPicking(custom); if (custom) setDates({ from, to }); }, [custom, from, to, range]);

  if (!data && loading) return <PageLoader />;
  if (!data) return <ErrorState message={error} onRetry={reload} />;

  const t = data.totals;
  const lifetime = data.mode === 'all';
  const cards = [
    { key: 'visitors', label: 'Visitors', help: 'Different people (browsers)', icon: Users },
    { key: 'visits', label: 'Visits', help: 'Times they came to the site', icon: MousePointerClick },
    { key: 'views', label: 'Page views', help: 'Pages they opened', icon: FileText },
  ];

  return (
    <>
      <PageHead crumbs="Admin / Overview" title="Visitors" actions={<button type="button" className="btn btn--secondary" onClick={reload} disabled={loading}><RefreshCw size={16} /> Refresh</button>} />
      <div className="v-range" role="group" aria-label="Period">
        {RANGES.map(([r, label]) => <button key={r} type="button" className="chip" aria-pressed={range === r && !picking} onClick={() => choose(r)}>{label}</button>)}
        <button type="button" className="chip" aria-pressed={picking || custom} aria-expanded={picking} onClick={openPicker}><CalendarDays size={16} aria-hidden="true" /> Custom date</button>
        <span className="small muted"><strong>{num(data.online)}</strong> on the site in the last 5 minutes</span>
      </div>
      {picking && (
        <form className="v-dates panel" onSubmit={apply}>
          <div className="field"><label htmlFor="v-from">From</label><input id="v-from" className="input" type="date" required min="2020-01-01" max={dates.to && dates.to < today ? dates.to : today} value={dates.from} onChange={(e) => setDates({ ...dates, from: e.target.value })} /></div>
          <div className="field"><label htmlFor="v-to">To</label><input id="v-to" className="input" type="date" required min={dates.from || '2020-01-01'} max={today} value={dates.to} onChange={(e) => setDates({ ...dates, to: e.target.value })} /></div>
          <button type="submit" className="btn btn--primary" disabled={loading}>Show</button>
          {data.since && <span className="hint">Counting started on {formatDate(data.since)}.</span>}
        </form>
      )}
      {error && <div className="form-alert form-alert--error" role="alert" style={{ marginBottom: 20 }}>{error}</div>}

      {!data.since ? (
        <div className="panel"><EmptyState title="Waiting for the first visitor" text="Counting has started. Visits appear here as soon as someone opens the website. Browsers that have opened this admin panel are not counted." /></div>
      ) : (
        <div style={{ opacity: loading ? 0.55 : 1, transition: 'opacity 0.15s' }} aria-busy={loading}>
          <p className="v-period">
            Showing <strong>{lifetime ? `life time, since ${formatDate(data.since)}` : isoDay(data.from) === isoDay(data.to) ? formatDate(data.from) : `${formatDate(data.from)} – ${formatDate(data.to)}`}</strong>
            {data.detailsSince && <> · {lifetime ? 'sources, places and pages are' : 'daily records are'} kept for 12 months, so {lifetime ? 'those lists' : 'these figures'} start on {formatDate(data.detailsSince)}</>}
          </p>
          <div className="stat-grid">
            {cards.filter((x) => !(lifetime && x.key === 'visitors')).map(({ key, label, help, icon: I }) => (
              <div className="stat" key={key}>
                <span className="icon-tile"><I size={20} aria-hidden="true" /></span>
                <div><div className="stat__label">{label}</div><div className="stat__value">{num(t[key])}</div>{data.previous ? <Delta now={t[key]} before={data.previous[key]} /> : <span className="hint">{help}</span>}</div>
              </div>
            ))}
            <div className="stat" style={lifetime ? { order: -1 } : undefined}>
              <span className="icon-tile"><Globe size={20} aria-hidden="true" /></span>
              <div><div className="stat__label">Life time visitors</div><div className="stat__value">{num(data.lifetimeVisitors)}</div><span className="hint">since {formatDate(data.since)}</span></div>
            </div>
          </div>

          <div className="panel" style={{ marginBottom: 20 }}>
            <div className="panel__head"><h2>Visitors per {data.unit}</h2><span className="hint">India time</span></div>
            <div className="panel__body"><VisitorChart key={`${data.from}${data.to}`} points={data.points} unit={data.unit} /></div>
          </div>

          <div className="v-grid">
            <BarList title="Where visitors come from" total={t.visits} rows={data.sources.map((s) => ({ label: s.source === 'Direct' ? 'Direct / unknown' : s.source, hint: s.channel === s.source ? '' : s.channel, count: s.count }))} />
            <BarList title="Type of source" total={t.visits} rows={data.channels.map((c) => ({ label: c.channel === 'Direct' ? 'Direct / unknown' : c.channel, count: c.count }))} />
            <BarList title="Cities" total={t.visits} rows={data.cities.map((c) => ({ label: c.city || 'Unknown city', hint: countryName(c.country), count: c.count }))} />
            <BarList title="Countries" total={t.visits} rows={data.countries.map((c) => ({ label: countryName(c.country), count: c.count }))} />
            <BarList title="Most viewed pages" unit="Page views" total={t.views} rows={data.pages.map((x) => ({ label: x.path === '/' ? 'Homepage' : x.path, count: x.count }))} />
            <BarList title="Devices" total={t.visits} rows={data.devices.map((d) => ({ label: d.device, count: d.count }))} />
            {data.campaigns.length > 0 && <BarList title="Campaigns" total={t.visits} rows={data.campaigns.map((c) => ({ label: c.campaign, hint: c.source, count: c.count }))} />}
          </div>

          <div className="panel" style={{ marginTop: 20 }}>
            <div className="panel__head"><h2>Latest visits</h2></div>
            <div className="a-table-wrap">
              <table className="a-table">
                <thead><tr><th>Time</th><th>Came from</th><th>Location</th><th>First page</th><th>Pages</th><th>Device</th></tr></thead>
                <tbody>
                  {data.recent.length === 0 && <tr><td colSpan={6} className="muted">No visits in this period.</td></tr>}
                  {data.recent.map((v) => (
                    <tr key={v.id}><td className="small">{formatDateTime(v.startedAt)}</td><td>{v.source === 'Direct' ? 'Direct / unknown' : v.source}</td><td>{place(v)}</td><td>{v.landing === '/' ? 'Homepage' : v.landing}</td><td>{v.pages}</td><td>{v.device}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <div className="notice notice--info" style={{ marginTop: 20 }}>
        <span>
          <strong>Direct / unknown</strong> means the visitor typed your address, used a bookmark, or tapped a link in an app that hides where it came from — WhatsApp usually does.
          To see those visits, add a tag to links you share, for example <code style={{ wordBreak: 'break-all' }}>{window.location.origin}/?utm_source=whatsapp&amp;utm_campaign=diwali-offer</code>.
          Locations are approximate. Your own browser is not counted after you open this admin panel.
        </span>
      </div>
    </>
  );
}
