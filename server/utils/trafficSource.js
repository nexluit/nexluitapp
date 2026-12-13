// Turns a referrer host, campaign tags and the browser's user agent into "where did this visitor come from".
const KNOWN = [
  // AI assistants come first: gemini.google.com would otherwise count as Google search.
  [/(^|\.)(chatgpt\.com|openai\.com)$/, 'ChatGPT', 'AI assistant'],
  [/(^|\.)perplexity\.ai$/, 'Perplexity', 'AI assistant'],
  [/^gemini\.google\.com$/, 'Gemini', 'AI assistant'],
  [/(^|\.)claude\.ai$/, 'Claude', 'AI assistant'],
  [/^copilot\.microsoft\.com$/, 'Copilot', 'AI assistant'],
  [/^(mail\.google\.com|com\.google\.android\.gm)$/, 'Gmail', 'Email'],
  [/^(outlook\.|mail\.yahoo\.)/, 'Webmail', 'Email'],
  [/^(business\.google\.com|maps\.google\.|com\.google\.android\.apps\.maps)/, 'Google Maps', 'Search'],
  [/^(www\.)?google\.[a-z.]+$|^com\.google\.android\.googlequicksearchbox$/, 'Google', 'Search'],
  [/(^|\.)bing\.com$/, 'Bing', 'Search'],
  [/(^|\.)duckduckgo\.com$/, 'DuckDuckGo', 'Search'],
  [/(^|\.)search\.yahoo\.com$|^(www\.)?yahoo\.com$/, 'Yahoo', 'Search'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$|^com\.facebook\./, 'Facebook', 'Social'],
  [/(^|\.)instagram\.com$|^com\.instagram\./, 'Instagram', 'Social'],
  [/(^|\.)(whatsapp\.com|wa\.me)$|^com\.whatsapp/, 'WhatsApp', 'Social'],
  [/(^|\.)(youtube\.com|youtu\.be)$|^com\.google\.android\.youtube$/, 'YouTube', 'Social'],
  [/(^|\.)(linkedin\.com|lnkd\.in)$|^com\.linkedin\./, 'LinkedIn', 'Social'],
  [/(^|\.)(twitter\.com|x\.com|t\.co)$|^com\.twitter\./, 'X (Twitter)', 'Social'],
  [/(^|\.)(threads\.net|threads\.com)$/, 'Threads', 'Social'],
  [/(^|\.)(t\.me|telegram\.org)$|^org\.telegram\./, 'Telegram', 'Social'],
];
// Common utm_source spellings.
const TAGS = {
  google: 'Google', facebook: 'Facebook', fb: 'Facebook', meta: 'Facebook', instagram: 'Instagram', ig: 'Instagram', whatsapp: 'WhatsApp', wa: 'WhatsApp',
  youtube: 'YouTube', linkedin: 'LinkedIn', twitter: 'X (Twitter)', x: 'X (Twitter)', telegram: 'Telegram', threads: 'Threads', bing: 'Bing',
};
const channelOf = (source) => KNOWN.find(([, name]) => name === source)?.[2];

export function classifySource({ referrer = '', utmSource = '', utmMedium = '', googleAd = false }, userAgent = '', ownHosts = []) {
  const host = referrer.toLowerCase().replace(/:\d+$/, '');
  const bare = host.replace(/^www\./, '');
  const internal = ownHosts.some((h) => h.replace(/^www\./, '') === bare);
  const known = host && !internal ? KNOWN.find(([rx]) => rx.test(host)) : null;
  const paid = googleAd || /^(cpc|ppc|paid.*|ads?|display)$/i.test(utmMedium);

  if (utmSource) {
    const source = TAGS[utmSource.toLowerCase()] || utmSource;
    const channel = paid ? 'Paid ads' : /^e-?mail$/i.test(utmMedium) ? 'Email' : channelOf(source) || 'Campaign';
    return { channel, source };
  }
  if (googleAd) return { channel: 'Paid ads', source: 'Google' };
  if (known) return { channel: known[2], source: known[1] };
  if (host && !internal) return { channel: 'Other website', source: bare };
  // Apps often hide the referrer, but their built-in browsers identify themselves.
  if (/Instagram/i.test(userAgent)) return { channel: 'Social', source: 'Instagram' };
  if (/FBAN|FBAV|FB_IAB/i.test(userAgent)) return { channel: 'Social', source: 'Facebook' };
  if (/LinkedInApp/i.test(userAgent)) return { channel: 'Social', source: 'LinkedIn' };
  return { channel: 'Direct', source: 'Direct' };
}

export const isBot = (ua = '') =>
  !ua || /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pagespeed|monitor|uptime|curl|wget|python|axios|node-fetch|^WhatsApp\//i.test(ua);

// Android phones say "Mobile", tablets do not. Checked over the whole text: apps such as Instagram add a second "Android" at the end.
export const deviceOf = (ua = '') =>
  /iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) ? 'Tablet' : /Mobi|iPhone|Android/i.test(ua) ? 'Mobile' : 'Desktop';
