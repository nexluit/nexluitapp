// Anonymous first-party visitor statistics (shown in Admin > Visitors).
// Stores a random ID in this browser; no cookies, no personal details, nothing sent to other companies.
import { recordVisit } from '../api/index.js';

const VISITOR = 'da-visitor';
const SESSION = 'da-visit';
const IGNORE = 'da-ignore-visits';
const IDLE = 30 * 60 * 1000;

const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');

// The team's own browsers are not counted once they have opened the admin panel.
export const ignoreThisBrowser = () => { try { localStorage.setItem(IGNORE, '1'); } catch { /* storage blocked */ } };

// How the visitor reached the site: only the referring site's host and campaign tags, never full URLs.
// Read once, when the script loads, because in-app navigation changes the address.
const readOrigin = () => {
  const q = new URLSearchParams(window.location.search);
  let referrer = '';
  try { referrer = document.referrer ? new URL(document.referrer).hostname : ''; } catch { /* unusual referrer */ }
  if (referrer === window.location.hostname) referrer = '';
  const origin = { referrer: referrer.slice(0, 200) };
  const tag = (name, max) => (q.get(name) || '').trim().slice(0, max);
  if (tag('utm_source', 60)) origin.utmSource = tag('utm_source', 60);
  if (tag('utm_medium', 60)) origin.utmMedium = tag('utm_medium', 60);
  if (tag('utm_campaign', 100)) origin.campaign = tag('utm_campaign', 100);
  if (q.has('gclid') || q.has('gbraid') || q.has('wbraid')) origin.googleAd = true;
  return origin;
};
let landing = typeof window === 'undefined' ? null : readOrigin();
let last = { path: '', at: 0 };

export function trackPageView(path) {
  try {
    if (navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1' || localStorage.getItem(IGNORE)) return;
    const now = Date.now();
    if (last.path === path && now - last.at < 1000) return; // React may run effects twice
    last = { path, at: now };

    let visitor = localStorage.getItem(VISITOR);
    if (!visitor) { visitor = newId(); localStorage.setItem(VISITOR, visitor); }

    let session = null;
    try { session = JSON.parse(localStorage.getItem(SESSION)); } catch { /* start a new visit */ }
    // A new visit starts after 30 idle minutes, or when the visitor arrives again from a different place.
    const arrived = landing && Object.values(landing).some(Boolean) ? landing : null;
    const changed = arrived && JSON.stringify(arrived) !== JSON.stringify(session?.origin);
    if (!session?.id || now - session.at > IDLE || changed) session = { id: newId(), origin: landing || { referrer: '' } };
    landing = null;
    session.at = now;
    localStorage.setItem(SESSION, JSON.stringify(session));

    recordVisit({ visitor, session: session.id, path, ...session.origin }).catch(() => {});
  } catch { /* statistics must never affect the page */ }
}
