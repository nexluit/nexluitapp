import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Icon from '../../utils/icons.jsx';

// Slim homepage banner that leads to the website hosting page.
export default function HostingBanner() {
  return (
    <section className="section" aria-labelledby="host-banner-title">
      <div className="container">
        <div className="host-banner">
          <span className="icon-tile"><Icon name="Globe" size={22} /></span>
          <div>
            <h2 id="host-banner-title">Need hosting for your website?</h2>
            <p>We help you pick the right plan and check whether a discount is available. The advice is free.</p>
          </div>
          <Link to="/website-hosting" className="btn btn--primary">See hosting help <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
