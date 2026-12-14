/**
 * Writes real HTML for every public page after `vite build`, so search engines, WhatsApp, LinkedIn and
 * other link previews see the right title, description, structured data and text without running JavaScript.
 * React replaces this HTML as soon as it loads.
 *
 * Output: dist/<route>/index.html for known pages, plus dist/app.html, the neutral shell that vercel.json
 * serves for every other address (admin, orders, articles and services added later in the admin panel).
 *
 * Catalogue text comes from server/seed/data. Text edited in the admin panel appears once the page's
 * JavaScript runs, which Google also does.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

// Canonical links and share images need an absolute address. Set VITE_SITE_URL to your domain.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configured = /localhost|127\.0\.0\.1/.test(process.env.VITE_SITE_URL || '') ? '' : process.env.VITE_SITE_URL;
const siteUrl = (configured || (vercelUrl ? `https://${vercelUrl}` : '')).replace(/\/$/, '');
globalThis.__SITE_URL__ = siteUrl;

const { PAGES, BRAND, softwareSolutions, softwareProcess, softwareFaqs, softwareValues, aiUses, values, ENGINEERING_BLUEPRINTS } = await import('../src/utils/siteContent.js');
const { organizationSchema, websiteSchema, breadcrumbSchema, serviceSchema, faqSchema } = await import('../src/utils/schema.js');
const { getBillingFaqs } = await import('../src/utils/billingFaqs.js');
const { hostingTypes, hostingSteps, hostingFaqs } = await import('../src/utils/hosting.js');
const data = (name) => import(`../../server/seed/data/${name}.js`);
const [{ default: categories }, { default: catalogue }, { buildContent }, { homeFaqs }, { default: products }, { default: blogs }, { serviceSeoTitle }] =
  await Promise.all(['categories', 'services', 'content', 'faqs', 'software', 'blogs', 'seoTitle'].map(data));

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const link = (to, label) => `<a href="${esc(to)}">${esc(label)}</a>`;
const list = (items) => (items?.length ? `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>` : '');
const section = (title, html) => (html ? `<section><h2>${esc(title)}</h2>${html}</section>` : '');
const pairs = (items = []) => list(items.map((i) => `<strong>${esc(i.title)}</strong>: ${esc(i.text || i.description)}`));
const faqHtml = (faqs = []) => faqs.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('');
const toFaqs = (rows) => rows.map(([question, answer]) => ({ question, answer }));
const crumbs = (...items) => [{ label: 'Home', to: '/' }, ...items];

const nav = [['/', 'Home'], ['/software-development', 'Software Development'], ['/software', 'Products'], ['/services', 'Business Services'], ['/pricing', 'Pricing'], ['/portfolio', 'Portfolio'], ['/about', 'About'], ['/blog', 'Blog'], ['/contact', 'Contact']];
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const render = ({ path: route, title, description, h1, lead, body = '', schema = [], type = 'website', noindex = false }) => {
  const url = siteUrl + (route === '/' ? '/' : route);
  const head = [
    `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    ...(!noindex && siteUrl ? [`<link rel="canonical" href="${esc(url)}" />`, `<meta property="og:url" content="${esc(url)}" />`, `<meta name="twitter:image" content="${siteUrl}/og-image.png" />`] : []),
    ...schema.filter(Boolean).map((s) => `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
  const snapshot = `<div class="snapshot"><nav aria-label="Main">${nav.map(([to, l]) => link(to, l)).join('')}</nav><main><h1>${esc(h1)}</h1><p class="lead">${esc(lead || description)}</p>${body}</main></div>`;
  return template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(description)}" />`)
    .replace('content="/og-image.png"', () => `content="${siteUrl}/og-image.png"`)
    .replace('<meta property="og:type" content="website" />', () => `<meta property="og:type" content="${type}" />`)
    .replace('</head>', () => `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${snapshot}</div>`);
};

// ---------- Pages ----------
const services = catalogue.flatMap((block) => block.services.map(([name, slug, desc, opts = {}]) => ({
  name, slug, desc, opts, block, category: categories.find((c) => c.slug === block.category), url: `/services/${block.category}/${slug}`,
})));
const serviceLinks = (rows) => list(rows.map((s) => `${link(s.url, s.name)}: ${esc(s.desc)}`));
const categoryLinks = list(categories.map((c) => `${link(`/services/${c.slug}`, c.name)}: ${esc(c.shortDescription)}`));
const productLinks = list(products.map((p) => `${link(`/software/${p.slug}`, p.name)}: ${esc(p.shortDescription)}`));
const solutionLinks = list(softwareSolutions.map((s) => `${link(s.to, s.title)}: ${esc(s.text)}`));
const aiLinks = list(aiUses.map((u) => `${link(u.to, u.title)}: ${esc(u.text)}`));
const general = toFaqs(homeFaqs);
const org = organizationSchema({ contact: BRAND.contact, social: BRAND.social });
const { phone, email, addressIndia } = BRAND.contact;

const billingFaqs = getBillingFaqs({ onlinePayments: false, gstPercent: 0 });
const inr = (n) => `₹${n.toLocaleString('en-IN')}`;

const pages = [
  {
    ...PAGES.home, h1: 'Software engineered to run your business',
    schema: [org, websiteSchema(), faqSchema(softwareFaqs.slice(0, 6))],
    body: section('AI that does real work in your software', aiLinks) + section('Ready-made software you can launch under your brand', productLinks) + section('Custom software, built around your workflow', solutionLinks) + section('How your software gets built', pairs(softwareProcess))
      + section('Why businesses choose us for software', pairs(softwareValues)) + section('Common questions', faqHtml(softwareFaqs.slice(0, 6))),
  },
  {
    ...PAGES.softwareDevelopment, h1: 'Custom software engineered around your business workflow',
    schema: [breadcrumbSchema(crumbs({ label: 'Software Development', to: PAGES.softwareDevelopment.path })), serviceSchema({ name: 'Custom software development', shortDescription: PAGES.softwareDevelopment.description, subcategory: 'Software engineering' }, PAGES.softwareDevelopment.path), faqSchema(softwareFaqs)],
    body: section('What we design and engineer', solutionLinks) + section('AI automation solutions', aiLinks) + section('How a custom project runs', pairs(softwareProcess)) + section('Questions', faqHtml(softwareFaqs)),
  },
  {
    ...PAGES.pricing, h1: 'Plans that grow with your business',
    schema: [breadcrumbSchema(crumbs({ label: 'Pricing', to: PAGES.pricing.path })), faqSchema(billingFaqs)],
    body: products.map((p) => section(p.name, list(p.plans.map((x) => `<strong>${esc(x.name)}</strong>: ${inr(x.monthlyPrice)} a month or ${inr(x.yearlyPrice)} a year, plus ${inr(x.setupFee)} one-time setup`)) + `<p>${link(`/software/${p.slug}`, `${p.name} features`)}</p>`)).join('') + section('Billing questions', faqHtml(billingFaqs)),
  },
  {
    ...PAGES.hosting, h1: 'The right hosting, without overpaying',
    schema: [breadcrumbSchema(crumbs({ label: 'Website Hosting', to: PAGES.hosting.path })), faqSchema(hostingFaqs)],
    body: section('Which hosting suits you?', pairs(hostingTypes)) + section('How it works', pairs(hostingSteps)) + section('Hosting questions', faqHtml(hostingFaqs)),
  },
  {
    ...PAGES.portfolio, h1: 'Engineering blueprints & platform systems',
    schema: [breadcrumbSchema(crumbs({ label: 'Portfolio', to: PAGES.portfolio.path }))],
    body: section('Core platform architectures', list(ENGINEERING_BLUEPRINTS.map((b) => `<strong>${esc(b.title)}</strong>: ${esc(b.solution)}`))),
  },
  {
    ...PAGES.software, h1: 'AI-powered software, ready-made or built for you',
    schema: [breadcrumbSchema(crumbs({ label: 'Software', to: PAGES.software.path })), serviceSchema({ name: 'Custom and AI-powered software development', shortDescription: PAGES.software.description, subcategory: 'Software development' }, PAGES.software.path), faqSchema(softwareFaqs)],
    body: section('Ready-made platforms', productLinks) + section('AI that does real work in your software', aiLinks) + section('Custom software we build', solutionLinks) + section('How a custom project runs', pairs(softwareProcess)) + section('Software and AI questions', faqHtml(softwareFaqs)),
  },
  { ...PAGES.services, h1: 'Software, registration and compliance services', schema: [breadcrumbSchema(crumbs({ label: 'Services', to: '/services' }))], body: section('Service areas', categoryLinks) + categories.map((c) => section(c.name, list(services.filter((s) => s.category === c).map((s) => link(s.url, s.name))))).join('') },
  { ...PAGES.about, h1: 'About Nexluit Services', schema: [org], body: section('How we work', pairs(values)) },
  { ...PAGES.contact, h1: 'Contact Nexluit Services', schema: [org], body: [['Phone', phone], ['Email', email], ['Address', addressIndia]].filter(([, v]) => v).map(([k, v]) => `<p>${k}: ${esc(v)}</p>`).join('') },
  { ...PAGES.expert, h1: 'Talk to an expert' },
  { ...PAGES.calendar, h1: 'Statutory Compliance Calendar', schema: [breadcrumbSchema(crumbs({ label: 'Statutory Compliance Calendar', to: PAGES.calendar.path }))] },
  { ...PAGES.faq, h1: 'Frequently asked questions', schema: [faqSchema(general)], body: faqHtml(general) },
  { ...PAGES.blog, h1: 'Knowledge centre', body: list(blogs.map((b) => link(`/blog/${b.slug}`, b.title))) },
  ...[['privacy-policy', 'Privacy Policy'], ['terms', 'Terms & Conditions'], ['refund-policy', 'Refund Policy'], ['disclaimer', 'Disclaimer']].map(([slug, name]) => ({ path: `/${slug}`, title: `${name} | Nexluit Services`, description: `${name} of Nexluit Services.`, h1: name })),
  ...categories.map((c) => ({
    path: `/services/${c.slug}`, title: `${c.name} Services | Nexluit Services`, description: c.shortDescription, h1: c.name, lead: c.overview,
    schema: [breadcrumbSchema(crumbs({ label: 'Services', to: '/services' }, { label: c.name, to: `/services/${c.slug}` }))],
    body: section('All services', serviceLinks(services.filter((s) => s.category === c))) + section('Benefits', pairs(c.benefits)),
  })),
  ...services.map((s) => {
    const content = buildContent({ name: s.name, slug: s.slug, desc: s.desc, short: s.name, jurisdictions: s.opts.jurisdictions || [] }, s.block.group);
    const faqs = toFaqs(content.faqs || []);
    return {
      path: s.url, title: serviceSeoTitle(s.name), description: s.desc, h1: s.name,
      schema: [breadcrumbSchema(crumbs({ label: 'Services', to: '/services' }, { label: s.category.name, to: `/services/${s.category.slug}` }, { label: s.name, to: s.url })), serviceSchema({ name: s.name, shortDescription: s.desc, subcategory: s.block.subcategory, pillar: s.block.pillar }, s.url), faqs.length ? faqSchema(faqs) : null],
      body: section(`What is ${s.name}?`, content.overview) + section('Who needs it?', list((content.eligibility || []).map(esc))) + section('Benefits', pairs(content.benefits))
        + section('Documents required', (content.documentGroups || []).map((g) => `<h3>${esc(g.title)}</h3>${list(g.items.map(esc))}`).join('')) + section('Process', pairs(content.process)) + section('Questions', faqHtml(faqs))
        + section('Related services', list(services.filter((x) => x.block === s.block && x !== s).slice(0, 6).map((x) => link(x.url, x.name)))),
    };
  }),
  ...products.map((p) => ({
    path: `/software/${p.slug}`, title: p.seo?.title || `${p.name} | Nexluit Services`, description: p.seo?.description || p.shortDescription, h1: p.name, lead: p.tagline,
    schema: [breadcrumbSchema(crumbs({ label: 'Software', to: '/software' }, { label: p.name, to: `/software/${p.slug}` })), p.faqs?.length ? faqSchema(p.faqs) : null],
    body: `<p>${esc(p.shortDescription)}</p>${section('Highlights', list((p.highlights || []).map(esc)))}${section('Questions', faqHtml(p.faqs))}`,
  })),
  ...blogs.map((b) => ({ path: `/blog/${b.slug}`, title: b.seo?.title || b.title, description: b.seo?.description || b.excerpt, h1: b.title, type: 'article', body: b.content })),
];

// ---------- Write ----------
await writeFile(path.join(dist, 'app.html'), template);
await writeFile(path.join(dist, '404.html'), render({
  path: '/404',
  title: 'Page not found | Nexluit Services',
  description: 'The requested page could not be found.',
  h1: 'We couldn’t find that page',
  lead: 'The page may have moved or does not exist.',
  noindex: true,
}));
for (const page of pages) {
  const file = path.join(dist, page.path, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, render(page));
}
console.log(`Prerendered ${pages.length} pages${siteUrl ? ` for ${siteUrl}` : ' (no canonical links: set VITE_SITE_URL to your domain)'}.`);
