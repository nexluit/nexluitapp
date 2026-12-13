import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, Phone, Mail } from 'lucide-react';
import Logo from './Logo.jsx';
import MegaMenu from './MegaMenu.jsx';
import Icon from '../../utils/icons.jsx';
import MobileMenu from './MobileMenu.jsx';
import SearchModal from './SearchModal.jsx';
import { useSite } from '../../context/SiteContext.jsx';
import { useConsultation } from '../forms/ConsultationProvider.jsx';
import { companyMenu, headerMenus, pillarUrl, telHref } from '../../utils/siteContent.js';

// Hover timing: a short delay before opening, so crossing the bar does not flash menus, and a longer one
// before closing, so the pointer can travel down to the panel.
const OPEN_DELAY = 90;
const SWITCH_DELAY = 130;
const CLOSE_DELAY = 220;

const linkClass = ({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`;
const sectionOf = (path) => {
  if (path.startsWith('/software-development') || path.startsWith('/services/website-app-development')) return 'software-development';
  if (path.startsWith('/software')) return 'products';
  if (path.startsWith('/services')) return 'business-services';
  return companyMenu.links.some((l) => path.startsWith(l.url)) ? 'company' : null;
};

export default function Header() {
  const { navigation, settings } = useSite();
  const { openConsultation } = useConsultation();
  // One value for every overlay (a menu key, 'search' or 'drawer'), so only one can ever be open.
  const [overlay, setOverlay] = useState(null);
  const searchOpen = overlay === 'search';
  const mobileOpen = overlay === 'drawer';
  const openKey = searchOpen || mobileOpen ? null : overlay;
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const timer = useRef(null);
  const hovered = useRef(null); // menu the mouse is on; stays null for touch and keyboard
  const quietUntil = useRef(0); // just after an overlay closes, a mouse resting on the bar should not pop a menu open
  const location = useLocation();
  const show = useCallback((next) => { clearTimeout(timer.current); if (!next) quietUntil.current = Date.now() + 400; setOverlay(next); }, []);
  // Closes only the overlay that asked, never one that has just replaced it.
  const closeSearch = useCallback(() => { quietUntil.current = Date.now() + 400; setOverlay((o) => (o === 'search' ? null : o)); }, []);
  const closeDrawer = useCallback(() => setOverlay((o) => (o === 'drawer' ? null : o)), []);

  // Close menus on route change
  useEffect(() => { show(null); }, [location.pathname, location.search, location.hash, show]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ctrl/Cmd + K opens search; Escape closes open dropdowns
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key?.toLowerCase() === 'k') {
        e.preventDefault();
        if (!document.querySelector('.modal')) show('search'); // not on top of another dialog
      }
      if (e.key === 'Escape') show(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [show]);

  // Click outside closes the mega menu
  useEffect(() => {
    if (!openKey) return undefined;
    const onDown = (e) => { if (!headerRef.current?.contains(e.target)) show(null); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [openKey, show]);

  const menus = headerMenus(navigation);
  const openPillar = menus.find((p) => p.key === openKey);
  const talk = () => { show(null); openConsultation(); };

  // Mouse: menus follow the pointer. Touch and keyboard keep using tap, Enter and Escape.
  const schedule = (key, delay) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOverlay((o) => (o === 'search' || o === 'drawer' ? o : key)), delay); };
  useEffect(() => () => clearTimeout(timer.current), []);
  const onMouse = (fn) => (e) => { if (e.pointerType === 'mouse') fn(); };
  const hoverMenu = (key) => ({
    onPointerEnter: onMouse(() => { hovered.current = key; if (Date.now() > quietUntil.current) schedule(key, openKey ? SWITCH_DELAY : OPEN_DELAY); }),
    onPointerLeave: onMouse(() => { hovered.current = null; schedule(null, CLOSE_DELAY); }),
  });
  const hoverPanel = {
    onPointerEnter: onMouse(() => clearTimeout(timer.current)),
    onPointerLeave: onMouse(() => schedule(null, CLOSE_DELAY)),
  };
  // A mouse click on a menu that hover already opened keeps it open instead of closing it.
  const clickMenu = (key) => (e) => {
    clearTimeout(timer.current);
    const byMouse = e.detail !== 0 && hovered.current === key;
    setOverlay((prev) => (prev === key && !byMouse ? null : key));
  };
  const activeSection = sectionOf(location.pathname);
  const trigger = (key, name) => (
    <button
      type="button"
      className={`nav__trigger ${activeSection === key ? 'nav__trigger--active' : ''}`}
      aria-expanded={openKey === key}
      aria-controls={`mega-${key}`}
      onClick={clickMenu(key)}
    >
      <span>{name}</span> <ChevronDown size={15} className="nav__chev" aria-hidden="true" />
    </button>
  );

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="utility-bar">
        <div className="container">
          <span>Technology &amp; Software Solutions · Business Registration &amp; Compliance</span>
          <div className="utility-bar__group">
            {settings.contact.phone && <a className="utility-bar__item" href={telHref(settings.contact.phone)}><Phone size={13} aria-hidden="true" /> {settings.contact.phone}</a>}
            {settings.contact.email && <a className="utility-bar__item" href={`mailto:${settings.contact.email}`}><Mail size={13} aria-hidden="true" /> {settings.contact.email}</a>}
            <Link to="/compliance-calendar">Compliance Calendar</Link>
            <Link to="/faq">FAQ</Link>
          </div>
        </div>
      </div>

      <header ref={headerRef} className={`header ${scrolled ? 'header--scrolled' : ''} ${openKey ? 'header--mega' : ''}`}>
        <div className="container header__inner">
          <Logo />
          <nav className="nav" aria-label="Main">
            <ul className="nav__list">
              <li>
                <NavLink className={linkClass} to="/" end onClick={() => window.scrollTo({ top: 0 })}>Home</NavLink>
              </li>
              {menus.map((p) => (p.columns?.length ? (
                <li key={p.key} {...hoverMenu(p.key)}>{trigger(p.key, p.name)}</li>
              ) : (
                <li key={p.key}><Link className="nav__link" to={pillarUrl(p.key)}>{p.name}</Link></li>
              )))}
              <li><NavLink className={linkClass} to="/pricing">Pricing</NavLink></li>
              <li {...hoverMenu('company')}>
                {trigger('company', companyMenu.name)}
                {openKey === 'company' && (
                  <div className="nav-drop" id="mega-company">
                    <ul>
                      {companyMenu.links.map((l) => (
                        <li key={l.url}>
                          <Link to={l.url} onClick={() => show(null)}>
                            <span className="nav-drop__icon"><Icon name={l.icon} size={17} /></span>
                            <span><strong>{l.name}</strong><small>{l.text}</small></span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
              <li><NavLink className={linkClass} to="/contact">Contact</NavLink></li>
            </ul>
          </nav>
          <div className="header__actions">
            <button type="button" className="search-trigger" onClick={() => show('search')} aria-label="Search services">
              <Search size={18} aria-hidden="true" /><span>Search services</span><kbd>Ctrl K</kbd>
            </button>
            <button type="button" className="btn btn--primary header__cta" onClick={talk}>Get a Free Quote</button>
            <button type="button" className="icon-btn header__mobile-btn" onClick={() => show('drawer')} aria-label="Open menu" aria-expanded={mobileOpen}>
              <Menu size={24} />
            </button>
          </div>
        </div>
        {openPillar && (
          <MegaMenu pillar={openPillar} id={`mega-${openPillar.key}`} phone={settings?.contact?.phone} onNavigate={() => show(null)} onTalk={talk} hoverProps={hoverPanel} />
        )}
      </header>
      {openPillar && <div className="mega-backdrop" aria-hidden="true" onClick={() => show(null)} />}

      <MobileMenu open={mobileOpen} onClose={closeDrawer} navigation={navigation} settings={settings} onSearch={() => show('search')} onTalk={talk} />
      <SearchModal open={searchOpen} onClose={closeSearch} onTalk={talk} />
    </>
  );
}
