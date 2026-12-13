import { useEffect, useState } from 'react';

// True while any element matching the selector is on screen. Pass a key (such as the pathname) to look the elements up again.
export default function useInView(selector, key) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const targets = document.querySelectorAll(selector);
    setInView(false);
    if (!targets.length || !('IntersectionObserver' in window)) return undefined;
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
      setInView(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [selector, key]);
  return inView;
}
