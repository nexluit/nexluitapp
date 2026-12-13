import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

// Round button that appears after one screen of scrolling and returns the visitor to the top.
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = () => {
    window.scrollTo({ top: 0 }); // smooth or instant: follows scroll-behavior in base.css
    document.getElementById('main')?.focus({ preventScroll: true }); // the button hides, so move keyboard focus with the page
  };

  return (
    <button type="button" className={`to-top ${show ? 'to-top--show' : ''}`} onClick={toTop} aria-label="Back to top" title="Back to top">
      <ArrowUp size={22} aria-hidden="true" />
    </button>
  );
}
