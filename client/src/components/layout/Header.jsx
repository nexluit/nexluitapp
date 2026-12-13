import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, Phone, Mail } from 'lucide-react';
import Logo from './Logo.jsx';
import MegaMenu from './MegaMenu.jsx';
import MobileMenu from './MobileMenu.jsx';
import SearchModal from './SearchModal.jsx';
import { useSite } from '../../context/SiteContext.jsx';
import { useConsultation } from '../forms/ConsultationProvider.jsx';
import { headerMenus, pillarUrl, telHref } from '../../utils/siteContent.js';

export default function Header() {
  const { navigation, settings } = useSite();
  const { openConsultation } = useConsultation();
  const [openKey, setOpenKey] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => { setOpenKey(null); setMobileOpen(false); }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ctrl/Cmd + K opens search; Escape closes open dropdowns
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true); }
      if (e.key === 'Escape') setOpenKey(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Click outside closes the mega menu
  useEffect(() => {
    if (!openKey) return undefined;
    const onDown = (e) => { if (!headerRef.current?.contains(e.target)) setOpenKey(null); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [openKey]);

  const menus = headerMenus(navigation);
  const openPillar = menus.find((p) => p.key === openKey);
  const talk = () => { setOpenKey(null); openConsultation(); };
  const toggleMenu = (key) => setOpenKey((prev) => (prev === key ? null : key));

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

      <header ref={headerRef} className={`header ${scrolled ? 'header--scrolled' : ''} ${openPillar ? 'header--mega' : ''}`}>
        <div className="container header__inner">
          <Logo />
          <nav className="nav" aria-label="Main">
            <ul className="nav__list">
              <li>
                <NavLink className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`} to="/" end onClick={() => window.scrollTo({ top: 0 })}>Home</NavLink>
              </li>
              {menus.map((p) => (p.columns?.length ? (
                <li key={p.key}>
                  <button
                    type="button"
                    className="nav__trigger"
                    aria-expanded={openKey === p.key}
                    aria-controls={`mega-${p.key}`}
                    onClick={() => toggleMenu(p.key)}
                  >
                    <span>{p.name}</span> <ChevronDown size={15} className="nav__chev" aria-hidden="true" />
                  </button>
                </li>
              ) : (
                <li key={p.key}><Link className="nav__link" to={pillarUrl(p.key)}>{p.name}</Link></li>
              )))}
              <li><NavLink className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`} to="/portfolio">Portfolio</NavLink></li>
              <li><NavLink className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`} to="/about">About</NavLink></li>
              <li><NavLink className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`} to="/blog">Blog</NavLink></li>
              <li><NavLink className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`} to="/contact">Contact</NavLink></li>
            </ul>
          </nav>
          <div className="header__actions">
            <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search services">
              <Search size={18} aria-hidden="true" /><span>Search services</span><kbd>Ctrl K</kbd>
            </button>
            <button type="button" className="btn btn--primary header__cta" onClick={talk}>Get a Free Quote</button>
            <button type="button" className="icon-btn header__mobile-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu" aria-expanded={mobileOpen}>
              <Menu size={24} />
            </button>
          </div>
        </div>
        {openPillar && (
          <MegaMenu pillar={openPillar} id={`mega-${openPillar.key}`} phone={settings?.contact?.phone} onNavigate={() => setOpenKey(null)} onTalk={talk} />
        )}
      </header>
      {openPillar && <div className="mega-backdrop" aria-hidden="true" onClick={() => setOpenKey(null)} />}

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} navigation={navigation} settings={settings} onSearch={() => setSearchOpen(true)} onTalk={talk} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onTalk={talk} />
    </>
  );
}
