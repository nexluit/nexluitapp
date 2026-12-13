import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ChevronDown, Search, X, Phone, Mail } from 'lucide-react';
import Logo from './Logo.jsx';
import useLockBodyScroll from '../../hooks/useLockBodyScroll.js';
import { companyMenu, headerMenus, pillarUrl, telHref, waLink } from '../../utils/siteContent.js';
import WhatsAppIcon from '../shared/WhatsAppIcon.jsx';
import SocialLinks from '../shared/SocialLinks.jsx';

export default function MobileMenu({ open, onClose, navigation, settings, onSearch, onTalk }) {
  const [expanded, setExpanded] = useState(null);
  useLockBodyScroll(open);
  if (!open) return null;

  return createPortal(
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <div className="drawer" role="dialog" aria-modal="true" aria-label="Main menu" onKeyDown={(e) => e.key === 'Escape' && onClose()}>
        <div className="drawer__head">
          <Logo />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close menu" autoFocus><X size={22} /></button>
        </div>
        <div className="drawer__body">
          <button type="button" className="search-trigger drawer__search" style={{ width: '100%', minWidth: 0 }} onClick={() => { onClose(); onSearch(); }}>
            <Search size={18} aria-hidden="true" /> What service are you looking for?
          </button>
          <Link className="m-link" to="/" onClick={() => { onClose(); window.scrollTo({ top: 0 }); }}>Home</Link>
          {headerMenus(navigation).map((p) => (!p.columns?.length ? (
            <Link key={p.key} className="m-link" to={pillarUrl(p.key)} onClick={onClose}>{p.name}</Link>
          ) : (
            <div className="m-acc" key={p.key}>
              <button type="button" className="m-acc__btn" aria-expanded={expanded === p.key} aria-controls={`m-${p.key}`} onClick={() => setExpanded(expanded === p.key ? null : p.key)}>
                {p.name} <ChevronDown size={18} aria-hidden="true" />
              </button>
              {expanded === p.key && (
                <div className="m-acc__panel" id={`m-${p.key}`}>
                  {p.columns.map((col) => (
                    <div className="m-acc__group" key={col.key || col.title}>
                      <h3>{col.title}</h3>
                      <ul>
                        {col.links.slice(0, 6).map((l) => <li key={l.url}><Link to={l.url} onClick={onClose}>{l.name}</Link></li>)}
                        <li><Link to={col.all?.url || `/services/${col.category.slug}`} onClick={onClose} style={{ color: 'var(--primary)', fontWeight: 600 }}>{col.all?.label || 'View all'} →</Link></li>
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )))}
          <Link className="m-link" to="/pricing" onClick={onClose}>Pricing</Link>
          <div className="m-acc">
            <button type="button" className="m-acc__btn" aria-expanded={expanded === 'company'} aria-controls="m-company" onClick={() => setExpanded(expanded === 'company' ? null : 'company')}>
              {companyMenu.name} <ChevronDown size={18} aria-hidden="true" />
            </button>
            {expanded === 'company' && (
              <div className="m-acc__panel" id="m-company">
                <div className="m-acc__group"><ul>{companyMenu.links.map((l) => <li key={l.url}><Link to={l.url} onClick={onClose}>{l.name}</Link></li>)}</ul></div>
              </div>
            )}
          </div>
          <Link className="m-link" to="/contact" onClick={onClose}>Contact</Link>
        </div>
        <div className="drawer__foot">
          <button type="button" className="btn btn--primary btn--lg btn--block" onClick={() => { onClose(); onTalk(); }}>Get a Free Quote</button>
          {settings?.contact?.whatsapp && (
            <a className="btn btn--wa btn--block" href={waLink(settings.contact.whatsapp, 'Hi Nexluit Services, I would like to know more about your services.')} target="_blank" rel="noopener noreferrer" onClick={onClose}>
              <WhatsAppIcon size={18} /> Chat on WhatsApp
            </a>
          )}
          <div className="drawer__contact">
            {settings?.contact?.phone && <a href={telHref(settings.contact.phone)}><Phone size={16} aria-hidden="true" /> {settings.contact.phone}</a>}
            {settings?.contact?.email && <a href={`mailto:${settings.contact.email}`}><Mail size={16} aria-hidden="true" /> {settings.contact.email}</a>}
          </div>
          <SocialLinks size={16} />
        </div>
      </div>
    </>,
    document.body
  );
}
