import { Link } from 'react-router-dom';
import logo from '../../assets/logo-nexluit.webp';
import logoDark from '../../assets/logo-nexluit-dark.svg';

// Official Nexluit Services logo. dark: white and green version for dark backgrounds.
export default function Logo({ to = '/', dark = false }) {
  return (
    <Link to={to} className="logo" aria-label="Nexluit Services – Home">
      <img className="logo__img" src={dark ? logoDark : logo} alt="Nexluit Services" width="552" height="120" loading={dark ? 'lazy' : undefined} />
    </Link>
  );
}
