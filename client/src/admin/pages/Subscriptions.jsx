import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Eye, Download, RefreshCw, Search } from 'lucide-react';
import { admin } from '../../api/index.js';
import useFetch from '../../hooks/useFetch.js';
import Modal from '../../components/ui/Modal.jsx';
import { Input, Textarea, Select } from '../../components/ui/Field.jsx';
import { PageHead, StatusBadge, Pager, useAdminList } from '../components/AdminUI.jsx';
import { CardSkeletons, EmptyState, ErrorState, PageLoader } from '../../components/ui/States.jsx';
import { formatDate, formatDateTime, downloadBlob } from '../../utils/format.js';
import { formatRupees } from '../../utils/software.js';
import { useAuth } from '../../context/AuthContext.jsx';

const STATUS_OPTIONS = [
  { value: 'requested', label: 'Requested (manual payment)' }, { value: 'created', label: 'Created (not paid)' },
  { value: 'authenticated', label: 'Authenticated' }, { value: 'active', label: 'Active' }, { value: 'pending', label: 'Pending (renewal failed)' },
  { value: 'halted', label: 'Halted' }, { value: 'paused', label: 'Paused' }, { value: 'cancelled', label: 'Cancelled' },
  { value: 'completed', label: 'Completed' }, { value: 'expired', label: 'Expired' },
];
const DELIVERY = [{ value: 'not_started', label: 'Setup not started' }, { value: 'in_progress', label: 'Setup in progress' }, { value: 'live', label: 'Live' }];
const MANUAL_STATUSES = ['requested', 'active', 'pending', 'halted', 'paused', 'cancelled', 'completed', 'expired'];

export default function Subscriptions() {
  const [params] = useSearchParams();
  const list = useAdminList(admin.subscriptions, { status: params.get('status') || '', product: '' });
  const products = useFetch(() => admin.software(), [], { cacheKey: 'admin-software-options' });
  const [viewId, setViewId] = useState(null);

  const exportCsv = async () => {
    const { page, ...params } = list.filters; // eslint-disable-line no-unused-vars
    downloadBlob(await admin.exportSubscriptions(params), 'nexluit-subscriptions.csv');
  };

  return (
    <>
      <PageHead crumbs="Admin / Software" title="Subscriptions" actions={<button type="button" className="btn btn--secondary" onClick={exportCsv}><Download size={16} /> Export CSV</button>} />
      <div className="panel">
        <div className="a-filters" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', padding: 16, alignItems: 'flex-end' }}>
          <div className="field" style={{ flex: '1 1 240px' }}>
            <label htmlFor="sub-q">Search</label>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: 16, color: 'var(--text-muted)' }} aria-hidden="true" />
              <input id="sub-q" className="input" style={{ paddingLeft: 36 }} placeholder="Reference, name, email, phone, company" value={list.filters.q} onChange={(e) => list.setFilter('q', e.target.value)} />
            </div>
          </div>
          <div style={{ flex: '0 1 220px' }}><Select label="Status" name="sub-status" id="sub-status" placeholder="All statuses" options={STATUS_OPTIONS} value={list.filters.status} onChange={(e) => list.setFilter('status', e.target.value)} /></div>
          <div style={{ flex: '0 1 260px' }}><Select label="Software" name="sub-product" id="sub-product" placeholder="All software" options={(products.data || []).map((p) => ({ value: p.slug, label: p.name }))} value={list.filters.product} onChange={(e) => list.setFilter('product', e.target.value)} /></div>
        </div>
        {list.loading ? <div style={{ padding: 20 }}><CardSkeletons count={4} className="grid" height={44} /></div>
          : list.error ? <ErrorState message={list.error} onRetry={list.reload} />
          : list.items.length === 0 ? <EmptyState title="No subscriptions yet" text="Orders placed from the software pages appear here." />
          : (
            <div className="a-table-wrap">
              <table className="a-table">
                <thead><tr><th>Date</th><th>Customer</th><th>Software &amp; plan</th><th>Amount</th><th>Status</th><th>Setup</th><th><span className="visually-hidden">Actions</span></th></tr></thead>
                <tbody>
                  {list.items.map((s) => (
                    <tr key={s._id}>
                      <td className="small">{formatDate(s.createdAt)}<div className="muted" style={{ fontFamily: 'monospace' }}>{s.reference}</div></td>
                      <td><strong>{s.customer?.name}</strong><div className="small muted">{s.customer?.company || s.customer?.phone}</div></td>
                      <td className="small">{s.productName}<div className="muted">{s.planName} · {s.billingCycle}</div></td>
                      <td className="small">{formatRupees(s.amounts?.recurringTotal, true)}<div className="muted">/{s.billingCycle === 'yearly' ? 'yr' : 'mo'}</div></td>
                      <td><StatusBadge value={s.status} />{s.mode === 'manual' && <div className="small muted">manual</div>}</td>
                      <td><StatusBadge value={s.deliveryStatus} /></td>
                      <td><button type="button" className="icon-btn" onClick={() => setViewId(s._id)} aria-label={`View ${s.reference}`}><Eye size={16} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        <Pager meta={list.meta} onPage={(p) => list.setFilter('page', p)} />
      </div>
      {viewId && <SubscriptionDetail id={viewId} onClose={() => setViewId(null)} onChanged={list.reload} />}
    </>
  );
}

function SubscriptionDetail({ id, onClose, onChanged }) {
  const { admin: me } = useAuth();
  const { data: sub, loading, error, reload } = useFetch(() => admin.subscription(id), [id]);
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);
  const [cancel, setCancel] = useState(null); // 'now' | 'end'

  useEffect(() => {
    if (sub) setForm({ deliveryStatus: sub.deliveryStatus, instanceUrl: sub.instanceUrl || '', note: '', status: sub.status });
  }, [sub]);

  const run = async (fn, okText) => {
    setBusy(true); setMsg({ type: '', text: '' });
    try { await fn(); setMsg({ type: 'success', text: okText }); reload(); onChanged(); }
    catch (err) { setMsg({ type: 'error', text: err.message }); }
    finally { setBusy(false); }
  };

  const save = (e) => {
    e.preventDefault();
    const body = { deliveryStatus: form.deliveryStatus, instanceUrl: form.instanceUrl.trim() };
    if (form.note.trim()) body.note = form.note.trim();
    if (sub.mode === 'manual' && form.status !== sub.status) body.status = form.status;
    run(() => admin.updateSubscription(id, body), 'Saved.');
  };

  const c = sub?.customer || {};
  const ended = sub && ['cancelled', 'completed', 'expired'].includes(sub.status);

  return (
    <Modal open onClose={onClose} title={sub ? `Subscription ${sub.reference}` : 'Subscription'} size="lg">
      {loading && !sub ? <PageLoader /> : error ? <ErrorState message={error.message} onRetry={reload} /> : sub && form && (
        <div className="form">
          {msg.text && <div className={`form-alert form-alert--${msg.type}`} role="status">{msg.text}</div>}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <StatusBadge value={sub.status} /><StatusBadge value={sub.deliveryStatus} />
            <span className="badge badge--muted">{sub.mode === 'online' ? 'Razorpay auto-renew' : 'Manual payment'}</span>
          </div>

          <div className="form-row">
            <dl className="small" style={{ margin: 0, display: 'grid', gap: 4 }}>
              <dt className="muted">Customer</dt>
              <dd style={{ margin: 0 }}><strong>{c.name}</strong>{c.company ? ` · ${c.company}` : ''}<br />
                <a href={`tel:${c.phone}`}>{c.phone}</a> · <a href={`mailto:${c.email}`}>{c.email}</a><br />
                {c.gstin && <>GSTIN: {c.gstin}<br /></>}
                {[c.address, c.city, c.state, c.pincode].filter(Boolean).join(', ')}
              </dd>
            </dl>
            <dl className="small" style={{ margin: 0, display: 'grid', gap: 4 }}>
              <dt className="muted">Plan</dt>
              <dd style={{ margin: 0 }}><strong>{sub.productName}</strong> – {sub.planName} ({sub.billingCycle})<br />
                First payment {formatRupees(sub.amounts?.firstPayment, true)} · renews {formatRupees(sub.amounts?.recurringTotal, true)}
                {sub.amounts?.gstPercent ? ` (incl. ${sub.amounts.gstPercent}% GST)` : ''}<br />
                Paid cycles: {sub.paidCount || 0}{sub.currentEnd ? ` · current cycle ends ${formatDate(sub.currentEnd)}` : ''}<br />
                Ordered {formatDateTime(sub.createdAt)}{sub.activatedAt ? ` · activated ${formatDate(sub.activatedAt)}` : ''}
              </dd>
            </dl>
          </div>
          {(sub.preferredDomain || sub.requirements) && (
            <div className="small"><span className="muted">Customer notes: </span>{sub.preferredDomain && <>Domain: <strong>{sub.preferredDomain}</strong>. </>}{sub.requirements}</div>
          )}
          {sub.razorpay?.subscriptionId && (
            <div className="small muted">Razorpay: <code>{sub.razorpay.subscriptionId}</code>{sub.razorpay.shortUrl && <> · <a href={sub.razorpay.shortUrl} target="_blank" rel="noreferrer">payment link</a></>}</div>
          )}

          {cancel && (
            <div className="form-alert form-alert--error" role="alertdialog" aria-label="Confirm cancellation">
              <strong>Cancel this subscription?</strong>{' '}
              {cancel === 'end'
                ? 'The customer keeps access until the current cycle ends and will not be charged again.'
                : 'It stops immediately and no further payments will be collected. This cannot be undone.'}
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button type="button" className="btn btn--secondary btn--sm" onClick={() => setCancel(null)}>Keep subscription</button>
                <button type="button" className="btn btn--danger btn--sm" disabled={busy}
                  onClick={() => { const at = cancel === 'end'; setCancel(null); run(() => admin.cancelSubscription(id, { atCycleEnd: at }), 'Subscription cancelled.'); }}>
                  {cancel === 'end' ? 'Yes, cancel at cycle end' : 'Yes, cancel now'}
                </button>
              </div>
            </div>
          )}

          <form className="form" onSubmit={save} style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
            <div className="form-row">
              <Select label="Setup / delivery" name="d-status" id="d-status" options={DELIVERY} value={form.deliveryStatus} onChange={(e) => setForm({ ...form, deliveryStatus: e.target.value })} />
              {sub.mode === 'manual'
                ? <Select label="Subscription status" name="m-status" id="m-status" hint="Set to Active once the customer has paid" options={STATUS_OPTIONS.filter((o) => MANUAL_STATUSES.includes(o.value))} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} />
                : <Input label="Subscription status" name="o-status" id="o-status" value={sub.status} readOnly hint="Updated automatically by Razorpay" />}
            </div>
            <Input label="Customer’s software URL" name="i-url" id="i-url" type="url" placeholder="https://app.customer.com" value={form.instanceUrl} onChange={(e) => setForm({ ...form, instanceUrl: e.target.value })} />
            <Textarea label="Add an internal note" name="s-note" id="s-note" rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {sub.mode === 'online' && <button type="button" className="btn btn--secondary btn--sm" disabled={busy} onClick={() => run(() => admin.syncSubscription(id), 'Synced with Razorpay.')}><RefreshCw size={14} /> Sync with Razorpay</button>}
                {!ended && me?.role === 'superadmin' && (
                  <>
                    {sub.mode === 'online' && ['active', 'authenticated', 'pending'].includes(sub.status) && <button type="button" className="btn btn--secondary btn--sm" disabled={busy} onClick={() => setCancel('end')}>Cancel at cycle end</button>}
                    <button type="button" className="btn btn--danger btn--sm" disabled={busy} onClick={() => setCancel('now')}>Cancel now</button>
                  </>
                )}
              </div>
              <button type="submit" className="btn btn--primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
            </div>
          </form>

          {sub.payments?.length > 0 && (
            <div className="small">
              <strong>Payments</strong>
              <ul style={{ margin: '6px 0 0 18px' }}>{sub.payments.map((p) => <li key={p.paymentId}>{formatDateTime(p.at)} · {formatRupees(p.amount, true)} · {p.status}{p.method ? ` · ${p.method}` : ''} · <code>{p.paymentId}</code></li>)}</ul>
            </div>
          )}
          {sub.notes?.length > 0 && (
            <div className="small">
              <strong>Notes</strong>
              <ul style={{ margin: '6px 0 0 18px' }}>{[...sub.notes].reverse().map((n, i) => <li key={i}>{n.text} <span className="muted">— {n.by}, {formatDateTime(n.at)}</span></li>)}</ul>
            </div>
          )}
          {sub.events?.length > 0 && (
            <details className="small"><summary>Event history ({sub.events.length})</summary>
              <ul style={{ margin: '6px 0 0 18px' }}>{[...sub.events].reverse().map((e, i) => <li key={i}>{formatDateTime(e.at)} · {e.type}</li>)}</ul>
            </details>
          )}

        </div>
      )}
    </Modal>
  );
}
