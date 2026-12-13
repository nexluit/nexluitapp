import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to top on page change (keeps #hash links working).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return undefined; }
    // Content above the target may still be loading, so aim again shortly after, unless the visitor scrolls.
    const timers = [50, 400, 1000].map((ms) => setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), ms));
    const stop = () => timers.forEach(clearTimeout);
    const events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    return () => { stop(); events.forEach((e) => window.removeEventListener(e, stop)); };
  }, [pathname, hash]);
  return null;
}
