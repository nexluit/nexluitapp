import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import Logo from './Logo.jsx';
import NewsletterForm from '../forms/NewsletterForm.jsx';
import { useSite } from '../../context/SiteContext.jsx';
import Icon from '../../utils/icons.jsx';
import { pillarUrl, softwareProducts, telHref, waLink } from '../../utils/siteContent.js';
import WhatsAppIcon from '../shared/WhatsAppIcon.jsx';
import SocialLinks from '../shared/SocialLinks.jsx';
import BackToTop from './BackToTop.jsx';
import DownloadApp from './DownloadApp.jsx';

export default function Footer() {
  const { navigation, settings } = useSite();
  const c = settings?.contact || {};
  const year = new Date().getFullYear();

  return (
    <footer className="footer" data-hide-sticky>
      <div className="container">
        <div className="footer__news">
          <div>
            <h2>Software tips and updates by email</h2>
            <p>Occasional emails only. Unsubscribe anytime.</p>
          </div>
          <NewsletterForm />
        </div>
        <div className="footer__main">
          <div className="footer__brand">
            <Logo dark />
            <p>We build AI-powered custom software and ready-made platforms that businesses run on. We also handle company registration and compliance.</p>
            <ul className="footer__contact">
              {c.phone && <li><Phone size={16} aria-hidden="true" /> <a href={telHref(c.phone)}>{c.phone}</a></li>}
              {c.whatsapp && <li><WhatsAppIcon size={16} /> <a href={waLink(c.whatsapp, 'Hi Nexluit Services, I would like to know more about your services.')} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>}
              {c.email && <li><Mail size={16} aria-hidden="true" /> <a href={`mailto:${c.email}`}>{c.email}</a></li>}
              {c.addressIndia && <li><MapPin size={16} aria-hidden="true" /> {c.addressIndia}</li>}
            </ul>
            <SocialLinks className="footer__social" />
          </div>
          <div className="footer__products">
            <h3>Software &amp; AI</h3>
            <ul>
              <li><Link to="/software-development"><Icon name="Code2" size={16} />Custom Software &amp; ERP</Link></li>
              {softwareProducts.map((p) => <li key={p.slug}><Link to={`/software/${p.slug}`}><Icon name={p.icon} size={16} />{p.name}</Link></li>)}
              <li><Link to="/software-development#ai"><Icon name="Bot" size={16} />AI Automation Solutions</Link></li>
            </ul>
          </div>
          <div className="footer__business">
            <h3>Business Services</h3>
            <ul>
              {navigation.filter((p) => p.key !== 'technology').map((p) => <li key={p.key}><Link to={pillarUrl(p.key)}>{p.name}</Link></li>)}
              <li><Link to="/compliance-calendar">Compliance Calendar</Link></li>
              <li><Link to="/services">All Business Services</Link></li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><Link to="/" onClick={() => window.scrollTo({ top: 0 })}>Home</Link></li>
              <li><Link to="/pricing">Plans &amp; pricing</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/website-hosting">Website hosting</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
            <DownloadApp />
          </div>
        </div>
        <p className="footer__disclaimer">
          Nexluit Services is a private professional services provider and is not a government body. Government fees, processing times and approvals are decided by the respective authorities.
        </p>
        <div className="footer__bottom">
          <span>© {year} Nexluit Services. All rights reserved.</span>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
            <li><Link to="/refund-policy">Refund Policy</Link></li>
            <li><Link to="/disclaimer">Disclaimer</Link></li>
          </ul>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
