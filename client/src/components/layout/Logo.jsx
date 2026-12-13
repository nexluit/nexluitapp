import { Link } from 'react-router-dom';
import logo from '../../assets/logo-nexluit.webp';

// Official Nexluit Services logo.
export default function Logo({ to = '/' }) {
  return (
    <Link to={to} className="logo" aria-label="Nexluit Services – Home">
      <img className="logo__img" src={logo} alt="Nexluit Services" width="552" height="120" />
    </Link>
  );
}
