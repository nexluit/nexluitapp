import { SITE_NAME, TAGLINE, PAGES, BRAND } from './siteContent.js';

// JSON-LD structured data builders (Organization, Breadcrumb, Service, FAQ, Article).
// In the browser the URL comes from VITE_SITE_URL or the address bar; scripts/prerender.js sets globalThis.__SITE_URL__.
export const SITE_URL = ((import.meta.env && import.meta.env.VITE_SITE_URL) || globalThis.__SITE_URL__ || globalThis.location?.origin || '').replace(/\/$/, '');
const ORG_ID = `${SITE_URL}/#organization`;
const ORG_REF = { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: SITE_URL };

export const organizationSchema = (settings) => {
  const c = settings?.contact || {};
  const sameAs = Object.values(settings?.social || {}).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: SITE_NAME,
    alternateName: 'Nexluit',
    description: PAGES.home.description,
    slogan: TAGLINE,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}/og-image.png`,
    ...(c.phone ? { telephone: c.phone } : {}),
    ...(c.email ? { email: c.email } : {}),
    ...(c.phone || c.email ? {
      contactPoint: [{
        '@type': 'ContactPoint', contactType: 'customer service', areaServed: 'IN',
        ...(c.phone ? { telephone: c.phone } : {}), ...(c.email ? { email: c.email } : {}),
      }],
    } : {}),
    knowsAbout: ['Custom software development', 'AI software development', 'AI chatbots', 'Business process automation', 'Web application development', 'Mobile app development', 'Company registration', 'GST compliance', 'MCA compliance'],
    ...(c.addressIndia ? { address: { '@type': 'PostalAddress', ...(c.addressIndia === BRAND.contact.addressIndia ? BRAND.postalAddress : { streetAddress: c.addressIndia }), addressCountry: 'IN' } } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
};

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  alternateName: 'Nexluit',
  publisher: { '@id': ORG_ID },
  url: SITE_URL,
  potentialAction: { '@type': 'SearchAction', target: `${SITE_URL}/services?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
});

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, item: `${SITE_URL}${it.to || ''}` })),
});

export const serviceSchema = (s, url) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  description: s.shortDescription,
  url: `${SITE_URL}${url}`,
  serviceType: s.subcategory,
  provider: ORG_REF,
  areaServed: { '@type': 'Country', name: 'India' },
});

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
});

export const articleSchema = (post, url) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: post.title,
  description: post.excerpt,
  datePublished: post.publishedAt,
  dateModified: post.updatedAt || post.publishedAt,
  author: { '@type': 'Organization', name: post.author || SITE_NAME },
  publisher: ORG_REF,
  image: post.image?.url || `${SITE_URL}/og-image.png`,
  mainEntityOfPage: `${SITE_URL}${url}`,
});
