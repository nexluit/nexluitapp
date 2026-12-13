// Turns one catalogue entry into a Service document plus its FAQs. Shared by seed.js and addMissingServices.js.
import { buildContent } from './content.js';
import { serviceSeoTitle } from './seoTitle.js';

const shortName = (name) => name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/ Registration$/, '').replace(/\s+/g, ' ').trim();

export function buildService(block, category, [name, slug, desc, opts = {}], order) {
  const jurisdictions = opts.jurisdictions || [];
  const { faqs, related, ...pageContent } = buildContent({ name, slug, desc, short: shortName(name), jurisdictions }, block.group);
  const doc = {
    name,
    slug,
    category: category._id,
    subcategory: block.subcategory,
    pillar: block.pillar,
    lifecycleStage: block.lifecycle,
    icon: block.icon,
    shortDescription: desc,
    heroSummary: desc,
    ...pageContent,
    jurisdictions,
    keywords: [...(opts.kw || []), block.subcategory.toLowerCase(), category.name.toLowerCase()],
    popular: Boolean(opts.popular),
    featured: Boolean(opts.featured),
    showInMenu: true,
    menuOrder: order,
    status: 'published',
    contentReviewed: false,
    pricing: { show: false, plans: [] },
    timeline: { show: false },
    seo: { title: serviceSeoTitle(name), description: desc, keywords: opts.kw || [] },
  };
  return { doc, faqs, related: (opts.related || related || []).filter((r) => r !== slug) };
}
