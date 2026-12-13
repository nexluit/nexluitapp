import { useState } from 'react';
import { Plus, Pencil, Trash2, ExternalLink } from 'lucide-react';
import { admin } from '../../api/index.js';
import useFetch from '../../hooks/useFetch.js';
import Modal from '../../components/ui/Modal.jsx';
import { Input, Textarea, Select } from '../../components/ui/Field.jsx';
import { PageHead, StatusBadge, ConfirmDialog, Toggle, linesToArray, arrayToLines, pairsToArray, arrayToPairs } from '../components/AdminUI.jsx';
import { CardSkeletons, EmptyState, ErrorState } from '../../components/ui/States.jsx';
import Icon from '../../utils/icons.jsx';
import { formatRupees } from '../../utils/software.js';

const ICONS = ['Network', 'Sun', 'Store', 'GraduationCap', 'LayoutDashboard', 'MonitorSmartphone', 'Smartphone', 'Briefcase', 'Users', 'Receipt', 'Building2', 'Rocket'];
const PLAN_DEFAULTS = {
  basic: { key: 'basic', name: 'Basic', tagline: '', monthlyPrice: '', yearlyPrice: '', setupFee: '', features: '', highlighted: false, enabled: true },
  advanced: { key: 'advanced', name: 'Advanced', tagline: '', monthlyPrice: '', yearlyPrice: '', setupFee: '', features: '', highlighted: true, enabled: true },
  pro: { key: 'pro', name: 'Pro', tagline: '', monthlyPrice: '', yearlyPrice: '', setupFee: '', features: '', highlighted: false, enabled: true },
};
const KEYS = ['basic', 'advanced', 'pro'];

// "Feature | Basic | Advanced | Pro" per line  <->  [{ feature, values: [b, a, p] }]
const comparisonToText = (rows) => (rows || []).map((r) => [r.feature, ...(r.values || [])].join(' | ')).join('\n');
const textToComparison = (text) => linesToArray(text).map((l) => {
  const [feature, ...values] = l.split('|').map((c) => c.trim());
  return { feature, values: values.slice(0, 3) };
}).filter((r) => r.feature);

const toForm = (p) => ({
  name: p?.name || '', slug: p?.slug || '', tagline: p?.tagline || '', shortDescription: p?.shortDescription || '',
  icon: p?.icon || 'LayoutDashboard', demoUrl: p?.demoUrl || '', deliveryDays: p?.deliveryDays || '3–7 working days',
  order: p?.order ?? 0, status: p?.status || 'draft',
  idealFor: arrayToLines(p?.idealFor), highlights: arrayToLines(p?.highlights),
  faqs: arrayToPairs((p?.faqs || []).map((f) => ({ title: f.question, description: f.answer }))),
  comparison: comparisonToText(p?.comparison),
  complianceNote: p?.complianceNote || '', seoTitle: p?.seo?.title || '', seoDescription: p?.seo?.description || '',
  plans: Object.fromEntries(KEYS.map((k) => {
    const found = p?.plans?.find((x) => x.key === k);
    return [k, found ? { ...PLAN_DEFAULTS[k], ...found, features: arrayToLines(found.features) } : { ...PLAN_DEFAULTS[k], enabled: !p }];
  })),
});

const toBody = (f) => ({
  name: f.name, slug: f.slug, tagline: f.tagline, shortDescription: f.shortDescription, icon: f.icon,
  demoUrl: f.demoUrl.trim(), deliveryDays: f.deliveryDays, order: Number(f.order) || 0, status: f.status,
  idealFor: linesToArray(f.idealFor), highlights: linesToArray(f.highlights),
  faqs: pairsToArray(f.faqs).filter((x) => x.description).map((x) => ({ question: x.title, answer: x.description })),
  comparison: textToComparison(f.comparison),
  complianceNote: f.complianceNote, seo: { title: f.seoTitle, description: f.seoDescription },
  plans: KEYS.map((k) => f.plans[k]).filter((p) => p.enabled || p.monthlyPrice !== '').map((p) => ({
    key: p.key, name: p.name, tagline: p.tagline, monthlyPrice: Number(p.monthlyPrice) || 0, yearlyPrice: Number(p.yearlyPrice) || 0,
    setupFee: Number(p.setupFee) || 0, features: linesToArray(p.features), highlighted: Boolean(p.highlighted), enabled: Boolean(p.enabled),
  })),
});

export default function SoftwareProducts() {
  const { data, loading, error, reload } = useFetch(() => admin.software(), []);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(toForm(null));
  const [msg, setMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const open = (p) => { setMsg(''); setFieldErrors({}); setEditing(p || 'new'); setForm(toForm(p)); };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const setPlan = (key, field, value) => setForm((f) => ({ ...f, plans: { ...f.plans, [key]: { ...f.plans[key], [field]: value } } }));
  const fillYearly = (key) => {
    const m = Number(form.plans[key].monthlyPrice);
    if (m > 0) setPlan(key, 'yearlyPrice', String(m * 10));
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true); setMsg(''); setFieldErrors({});
    try {
      const body = toBody(form);
      if (editing === 'new') await admin.createSoftware(body); else await admin.updateSoftware(editing._id, body);
      setEditing(null); reload();
    } catch (err) {
      setMsg(err.message);
      setFieldErrors(err.errors || {});
    } finally { setSaving(false); }
  };

  const items = data || [];
  return (
    <>
      <PageHead crumbs="Admin / Software" title="Software products & pricing" actions={<button type="button" className="btn btn--primary" onClick={() => open()}><Plus size={16} /> New software</button>} />
      <div className="notice notice--info" style={{ marginBottom: 16 }}>
        Prices are in rupees before GST. A price change applies to new subscriptions only — existing subscribers keep the price they signed up at.
        Public pages refresh within a few minutes of saving.
      </div>
      <div className="panel">
        {loading ? <div style={{ padding: 20 }}><CardSkeletons count={4} className="grid" height={44} /></div>
          : error ? <ErrorState message={error.message} onRetry={reload} />
          : items.length === 0 ? (
            <EmptyState title="No software yet" text="Add a product, or run “npm run seed:software” on the server to load the starter catalogue." />
          ) : (
            <div className="a-table-wrap">
              <table className="a-table">
                <thead><tr><th>Software</th><th>Plans (monthly)</th><th>Active subscriptions</th><th>Status</th><th><span className="visually-hidden">Actions</span></th></tr></thead>
                <tbody>
                  {items.map((p) => (
                    <tr key={p._id}>
                      <td><div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><span className="icon-tile icon-tile--sm"><Icon name={p.icon} size={18} /></span><div><strong>{p.name}</strong><div className="small muted">/software/{p.slug}</div></div></div></td>
                      <td className="small">{(p.plans || []).filter((x) => x.enabled !== false).map((x) => `${x.name} ${formatRupees(x.monthlyPrice)}`).join(' · ') || '—'}</td>
                      <td>{p.activeSubscriptions}</td>
                      <td><StatusBadge value={p.status} /></td>
                      <td><div className="actions">
                        {p.status === 'published' && <a className="icon-btn" href={`/software/${p.slug}`} target="_blank" rel="noreferrer" aria-label="View on website"><ExternalLink size={16} /></a>}
                        <button type="button" className="icon-btn" onClick={() => open(p)} aria-label="Edit"><Pencil size={16} /></button>
                        <button type="button" className="icon-btn" onClick={() => setToDelete(p)} aria-label="Delete"><Trash2 size={16} /></button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </div>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing === 'new' ? 'New software' : `Edit ${editing?.name || ''}`} size="lg">
        <form className="form" onSubmit={save}>
          {msg && <div className="form-alert form-alert--error" role="alert">{msg}{Object.keys(fieldErrors).length > 0 && <ul style={{ margin: '6px 0 0 18px' }}>{Object.entries(fieldErrors).map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>}</div>}
          <div className="form-row">
            <Input label="Name" name="sw-name" id="sw-name" required value={form.name} onChange={set('name')} />
            <Input label="URL slug" name="sw-slug" id="sw-slug" hint="Leave empty to create from the name" value={form.slug} onChange={set('slug')} />
          </div>
          <Input label="Tagline" name="sw-tag" id="sw-tag" value={form.tagline} onChange={set('tagline')} />
          <Textarea label="Short description (cards, search results)" name="sw-short" id="sw-short" rows={2} maxLength={300} value={form.shortDescription} onChange={set('shortDescription')} />
          <div className="form-row">
            <Select label="Icon" name="sw-icon" id="sw-icon" options={ICONS} value={form.icon} onChange={set('icon')} />
            <Input label="Live demo URL" name="sw-demo" id="sw-demo" type="url" placeholder="https://demo.example.com" value={form.demoUrl} onChange={set('demoUrl')} />
          </div>
          <div className="form-row">
            <Input label="Typical setup time" name="sw-days" id="sw-days" value={form.deliveryDays} onChange={set('deliveryDays')} />
            <div className="form-row">
              <Input label="Display order" name="sw-order" id="sw-order" type="number" value={form.order} onChange={set('order')} />
              <Select label="Status" name="sw-status" id="sw-status" options={['draft', 'published']} value={form.status} onChange={set('status')} />
            </div>
          </div>

          <h3 style={{ margin: '12px 0 0' }}>Plans</h3>
          <p className="small muted" style={{ margin: 0 }}>Turn off a plan to hide it. Mark one plan as “Most popular”.</p>
          {KEYS.map((k) => {
            const p = form.plans[k];
            return (
              <fieldset key={k} className="panel" style={{ padding: 16, display: 'grid', gap: 12, opacity: p.enabled ? 1 : 0.6 }}>
                <legend className="small" style={{ fontWeight: 700, padding: '0 6px', textTransform: 'uppercase' }}>{k}</legend>
                <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                  <Toggle id={`pl-${k}-on`} label="Offer this plan" checked={p.enabled} onChange={(v) => setPlan(k, 'enabled', v)} />
                  <Toggle id={`pl-${k}-hl`} label="Most popular" checked={p.highlighted} onChange={(v) => setForm((f) => ({ ...f, plans: Object.fromEntries(KEYS.map((x) => [x, { ...f.plans[x], highlighted: x === k ? v : (v ? false : f.plans[x].highlighted) }])) }))} />
                </div>
                <div className="form-row">
                  <Input label="Plan name" name={`pl-${k}-name`} id={`pl-${k}-name`} required={p.enabled} value={p.name} onChange={(e) => setPlan(k, 'name', e.target.value)} />
                  <Input label="Plan tagline" name={`pl-${k}-tag`} id={`pl-${k}-tag`} value={p.tagline || ''} onChange={(e) => setPlan(k, 'tagline', e.target.value)} />
                </div>
                <div className="form-row sw-row-3">
                  <Input label="Monthly price (₹)" name={`pl-${k}-m`} id={`pl-${k}-m`} type="number" min="0" required={p.enabled} value={p.monthlyPrice} onChange={(e) => setPlan(k, 'monthlyPrice', e.target.value)} onBlur={() => !p.yearlyPrice && fillYearly(k)} />
                  <Input label="Yearly price (₹)" name={`pl-${k}-y`} id={`pl-${k}-y`} type="number" min="0" required={p.enabled} hint="Tip: 10 × monthly = 2 months free" value={p.yearlyPrice} onChange={(e) => setPlan(k, 'yearlyPrice', e.target.value)} />
                  <Input label="One-time setup (₹)" name={`pl-${k}-s`} id={`pl-${k}-s`} type="number" min="0" value={p.setupFee} onChange={(e) => setPlan(k, 'setupFee', e.target.value)} />
                </div>
                <Textarea label="Features (one per line)" name={`pl-${k}-f`} id={`pl-${k}-f`} rows={5} value={p.features} onChange={(e) => setPlan(k, 'features', e.target.value)} />
              </fieldset>
            );
          })}

          <Textarea label="Comparison table — one row per line: Feature | Basic | Advanced | Pro  (use ✓ for included, — for not included)" name="sw-cmp" id="sw-cmp" rows={8} value={form.comparison} onChange={set('comparison')} />
          <div className="form-row">
            <Textarea label="Key highlights (one per line)" name="sw-hl" id="sw-hl" rows={4} value={form.highlights} onChange={set('highlights')} />
            <Textarea label="Ideal for (one per line)" name="sw-ideal" id="sw-ideal" rows={4} value={form.idealFor} onChange={set('idealFor')} />
          </div>
          <Textarea label="FAQs — one per line: Question :: Answer" name="sw-faq" id="sw-faq" rows={6} value={form.faqs} onChange={set('faqs')} />
          <Textarea label="Compliance / legal note (optional)" name="sw-comp" id="sw-comp" rows={2} value={form.complianceNote} onChange={set('complianceNote')} />
          <div className="form-row">
            <Input label="SEO title" name="sw-seot" id="sw-seot" value={form.seoTitle} onChange={set('seoTitle')} />
            <Input label="SEO description" name="sw-seod" id="sw-seod" value={form.seoDescription} onChange={set('seoDescription')} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn--secondary" onClick={() => setEditing(null)}>Cancel</button>
            <button type="submit" className="btn btn--primary" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(toDelete)} onClose={() => setToDelete(null)}
        message={`Delete ${toDelete?.name}? Software that already has subscriptions cannot be deleted — set it to draft instead.`}
        onConfirm={async () => {
          try { await admin.deleteSoftware(toDelete._id); setToDelete(null); reload(); }
          catch (err) { setToDelete(null); alert(err.message); } // eslint-disable-line no-alert
        }} />
    </>
  );
}
