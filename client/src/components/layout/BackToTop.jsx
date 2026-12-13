import { ArrowUp } from 'lucide-react';

// Sits in the footer bottom bar, so it never covers page content.
export default function BackToTop() {
  const toTop = () => {
    window.scrollTo({ top: 0 }); // smooth or instant: follows scroll-behavior in base.css
    document.getElementById('main')?.focus({ preventScroll: true }); // move keyboard focus with the page
  };
  return (
    <button type="button" className="to-top" onClick={toTop}>
      Back to top <ArrowUp size={16} aria-hidden="true" />
    </button>
  );
}
