// Static site content (copy + links). Service and product data always comes from the API.
// Also read by scripts/prerender.js at build time, so keep this file free of browser-only code.

export const SITE_NAME = 'Nexluit Services';
export const TAGLINE = 'AI Software · Registration · Compliance';

// Title and description of every fixed page: used by <Seo> in the browser and by the prerendered HTML.
export const PAGES = {
  home: {
    path: '/',
    title: 'AI-Powered Custom Software Company | Nexluit Services',
    description: 'Nexluit Services builds AI-powered custom software, web and mobile apps, and offers ready-made MLM, multivendor e-commerce, solar vendor and e-learning software.',
  },
  software: {
    path: '/software',
    title: 'AI-Powered & Custom Software Development | Nexluit Services',
    description: 'Custom software, CRM, ERP, apps and AI solutions, plus ready-made MLM, marketplace, solar and e-learning platforms. Clear scope and quote before work starts.',
  },
  services: {
    path: '/services',
    title: 'All Services: Software, Registration & Compliance | Nexluit Services',
    description: 'Browse every service from Nexluit Services: software and app development, company registration, GST, income tax, MCA compliance, licences and ISO.',
  },
  about: {
    path: '/about',
    title: 'About Nexluit Services | AI-Powered Software Company',
    description: 'Nexluit Services is a technology company that builds AI-powered business software and supports companies with registration, tax, legal and compliance services.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Nexluit Services | Get a Software or Registration Quote',
    description: 'Talk to Nexluit Services about custom software, ready-made platforms, company registration, GST or compliance. Send a message or request a callback.',
  },
  expert: {
    path: '/talk-to-an-expert',
    title: 'Talk to an Expert | Nexluit Services',
    description: 'Tell Nexluit Services about your software idea, registration or compliance need. We will call you back and explain the next steps.',
  },
  calendar: {
    path: '/compliance-calendar',
    title: 'Statutory Compliance Calendar: GST, TDS, ITR & MCA Due Dates',
    description: 'Track monthly and annual Indian compliance due dates for GSTR-1, GSTR-3B, TDS, advance tax, ITR, MCA ROC filings (AOC-4, MGT-7) and PF/ESI.',
  },
  faq: {
    path: '/faq',
    title: 'Frequently Asked Questions | Nexluit Services',
    description: 'Answers to common questions about software development, business registration, compliance, pricing and support at Nexluit Services.',
  },
  blog: {
    path: '/blog',
    title: 'Guides on Software, Business Registration & Compliance | Nexluit Services',
    description: 'Practical guides on business software, starting a company, GST, income tax, MCA compliance and licences.',
  },
};

export const values = [
  { title: 'Built around your workflow', text: 'We study how your business works first, then design the software or service around it.', icon: 'Workflow' },
  { title: 'Clear scope before work starts', text: 'You get the features, document checklist and quote in writing before you commit.', icon: 'ClipboardCheck' },
  { title: 'Technology and compliance together', text: 'One team can register your company, build your software and keep your filings on track.', icon: 'Building2' },
  { title: 'Progress you can see', text: 'Regular demos for software projects and stage-by-stage updates for filings.', icon: 'MonitorSmartphone' },
  { title: 'Support after delivery', text: 'Maintenance, upgrades, renewals and returns continue after launch day.', icon: 'Headset' },
  { title: 'Online from anywhere in India', text: 'Meetings, documents and approvals are handled digitally.', icon: 'Globe2' },
];

// Custom software: homepage grid and the /software page. `to` points at the detailed service page.
const TECH = '/services/website-app-development';
export const softwareSolutions = [
  { title: 'Business management & ERP', text: 'Bring sales, purchases, staff, accounts and reports into one system.', icon: 'LayoutDashboard', to: `${TECH}/business-management-software` },
  { title: 'CRM & lead management', text: 'Capture every enquiry, assign follow-ups and track your sales pipeline.', icon: 'Users', to: `${TECH}/crm-development` },
  { title: 'Billing & inventory', text: 'GST-ready invoices, live stock, purchases and payment tracking.', icon: 'Receipt', to: `${TECH}/billing-invoice-software` },
  { title: 'E-commerce & marketplaces', text: 'Online stores with catalogue, cart, payments, shipping and order management.', icon: 'ShoppingCart', to: `${TECH}/e-commerce-website-development` },
  { title: 'Android & iOS apps', text: 'Mobile apps for your customers, field staff and delivery partners.', icon: 'Smartphone', to: `${TECH}/android-ios-app-development` },
  { title: 'HR & attendance', text: 'Employee records, attendance, leave and HR workflows online.', icon: 'ClipboardCheck', to: `${TECH}/employee-hr-management-system` },
  { title: 'Websites & web portals', text: 'Fast, search-friendly websites and customer, vendor or partner portals.', icon: 'Globe', to: `${TECH}/business-website-development` },
  { title: 'API & payment integrations', text: 'Connect payment gateways, WhatsApp, SMS, shipping and accounting tools.', icon: 'Plug', to: `${TECH}/api-integration` },
];

// What AI does inside the software we build. Examples are illustrations, not client data. `to` points at the service page.
export const aiUses = [
  {
    key: 'answer', tab: 'Answer customers', icon: 'Bot', title: 'Reply to customers at any hour', to: `${TECH}/ai-chatbot-development`,
    text: 'An assistant on your website and WhatsApp answers from your own catalogue, prices and policies. When a person is needed, it passes the chat to your team.',
    input: { label: 'Customer asks', text: 'Do you deliver to Guwahati, and can I pay on delivery?' },
    output: { label: 'Assistant replies', rows: [['Delivery', 'Yes, 3 to 5 working days'], ['Cash on delivery', 'Available up to ₹10,000'], ['Next step', 'Offers to place the order']] },
  },
  {
    key: 'read', tab: 'Read documents', icon: 'ScanText', title: 'Turn paperwork into data', to: `${TECH}/ai-document-processing`,
    text: 'Upload a bill, form or ID proof and the software fills in the fields. Your team checks and approves instead of typing.',
    input: { label: 'You upload', text: 'A photo of a supplier’s invoice' },
    output: { label: 'Software fills in', rows: [['Supplier', 'Matched to your vendor list'], ['Amount and GST', 'Read and totalled'], ['Status', 'Waiting for your approval']] },
  },
  {
    key: 'sell', tab: 'Prioritise leads', icon: 'Target', title: 'Call the right people first', to: `${TECH}/ai-lead-scoring-sales-assistant`,
    text: 'New enquiries are ranked by how ready they are to buy, with a short summary and a follow-up message drafted for you.',
    input: { label: 'This morning', text: '24 new enquiries from your website, calls and WhatsApp' },
    output: { label: 'Your call list', rows: [['Call now', 'Asked for a price twice'], ['Call today', 'Wants a site visit'], ['Send details', 'Comparing options']] },
  },
  {
    key: 'plan', tab: 'Forecast demand', icon: 'TrendingUp', title: 'See what next month needs', to: `${TECH}/ai-forecasting-analytics`,
    text: 'Your own sales history becomes a stock and sales forecast, and you can ask questions about it in plain language.',
    input: { label: 'You ask', text: 'What should I reorder before the festival season?' },
    output: { label: 'Software suggests', rows: [['Reorder first', 'Items likely to run out'], ['Hold', 'Slow-moving stock'], ['Why', 'Shows the sales behind it']] },
  },
];

export const softwareProcess = [
  { title: 'Discover', text: 'We map your workflow, users and goals on a call.' },
  { title: 'Scope & quote', text: 'You receive features, milestones and a price in writing.' },
  { title: 'Design', text: 'Screens are designed for your approval before coding.' },
  { title: 'Build & demo', text: 'We develop in milestones and show you working software.' },
  { title: 'Launch & support', text: 'Testing, deployment, training and ongoing maintenance.' },
];

export const softwareFaqs = [
  { question: 'What does custom software development mean?', answer: 'It means building an application around the way your business already works, instead of changing your process to suit an off-the-shelf product. It can be a web application, a mobile app or both.' },
  { question: 'Should I choose custom software or a ready-made platform?', answer: 'Choose a ready-made platform when your need is standard and you want to launch quickly on a monthly or yearly plan. Choose custom software when your workflow is unique, or when you need specific features, integrations or reports.' },
  { question: 'What does AI-powered software mean?', answer: 'It is business software with AI doing specific jobs inside it, such as answering customer questions, reading invoices, ranking leads or forecasting stock. It works from your own data, and your team approves anything important.' },
  { question: 'Can you add AI to the software we already use?', answer: 'Often, yes. If your current software has an API or we can access its data, we can connect AI features to it. We review the system first and tell you what is practical.' },
  { question: 'How much does custom software cost?', answer: 'The cost depends on the number of features, user roles, integrations and platforms. After a short discussion we share a written scope and quote, and work starts only after you approve it.' },
  { question: 'How long does a project take?', answer: 'It depends on the scope. We plan the work in milestones and agree the timeline with you before development begins, so the most important features can go live first.' },
  { question: 'Who owns the source code?', answer: 'Ownership terms are agreed in the project contract. We discuss this with you before the project starts.' },
  { question: 'Do you provide hosting and support after launch?', answer: 'Yes. We can deploy, host, secure and maintain the application, and add new features as your business grows.' },
  { question: 'Can you improve or take over existing software?', answer: 'Yes, in many cases. We review the current code and infrastructure first, then advise whether to improve it, integrate it or rebuild it.' },
];

// Homepage: why customers choose us for software.
export const softwareValues = [
  { title: 'Built around your workflow', text: 'We study how your business works first, then design the software around it.', icon: 'Workflow' },
  { title: 'Clear scope before work starts', text: 'You get the features, milestones and quote in writing before you commit.', icon: 'ClipboardCheck' },
  { title: 'Progress you can see', text: 'You see working software at every milestone, not only at the end.', icon: 'MonitorSmartphone' },
  { title: 'AI tested on your data', text: 'We try each AI feature on your real examples first, so you see how accurate it is.', icon: 'Sparkles' },
  { title: 'Your brand, your domain', text: 'Your logo, colours and domain on every screen your customers use.', icon: 'BadgeCheck' },
  { title: 'Support after launch', text: 'Hosting, updates, fixes and new features continue after launch day.', icon: 'Headset' },
];

// The ready-made products, shown on the homepage and in the footer. Live names and prices from the API replace
// these on the homepage as soon as they load, so the products stay visible even if the API is slow or down.
export const softwareProducts = [
  { slug: 'mlm-software', name: 'MLM Software', icon: 'Network', shortDescription: 'Direct-selling and network marketing platform with genealogy tree, automatic payouts, e-wallet and member app.', highlights: ['Binary, unilevel & matrix plans', 'Automatic commission engine', 'E-wallet, e-pins & payouts', 'KYC and TDS reports'] },
  { slug: 'multivendor-ecommerce-platform', name: 'Multivendor E-commerce Platform', icon: 'Store', shortDescription: 'Your own marketplace web app, where many sellers list and sell and you earn commission.', highlights: ['Seller onboarding & dashboards', 'Commission & payout engine', 'Payment gateway & shipping', 'Coupons, reviews & SEO'] },
  { slug: 'solar-vendor-management-software', name: 'Solar Vendor Management Software', icon: 'Sun', shortDescription: 'Leads, quotations, site surveys, installations, subsidy documents and AMC for solar companies.', highlights: ['Lead-to-commissioning pipeline', 'Site survey & installation tracking', 'Subsidy & net-metering documents', 'Inventory, AMC & service tickets'] },
  { slug: 'e-learning-software', name: 'E-learning Software', icon: 'GraduationCap', shortDescription: 'Sell courses, run live classes and conduct tests on your own branded learning platform.', highlights: ['Recorded & live classes', 'Tests, results & certificates', 'Course sales with payments', 'Student web & mobile access'] },
];

// The single "Software" menu: ready-made platforms, AI and custom builds together.
export const softwareMenu = {
  key: 'technology', name: 'Software', icon: 'Sparkles',
  description: 'AI-powered software: launch a ready-made platform or have one built around your business.',
  exploreLabel: 'See all software',
  columns: [
    { title: 'Ready-made platforms', icon: 'Rocket', all: { label: 'Compare platforms', url: '/software#ready-made' }, links: softwareProducts.map((p) => ({ name: p.name, url: `/software/${p.slug}` })) },
    {
      title: 'AI solutions', icon: 'Bot', all: { label: 'What AI can do', url: '/software#ai' },
      links: [
        { name: 'AI Chatbots', url: `${TECH}/ai-chatbot-development`, popular: true },
        { name: 'Document Processing', url: `${TECH}/ai-document-processing` },
        { name: 'Lead Scoring & Sales', url: `${TECH}/ai-lead-scoring-sales-assistant` },
        { name: 'Forecasting & Analytics', url: `${TECH}/ai-forecasting-analytics` },
        { name: 'Workflow Automation', url: `${TECH}/ai-workflow-automation` },
        { name: 'Add AI to Your Software', url: `${TECH}/ai-integration` },
      ],
    },
    {
      title: 'Custom software', icon: 'LayoutDashboard', all: { label: 'What we build', url: '/software#custom' },
      links: [
        { name: 'CRM Development', url: `${TECH}/crm-development`, popular: true },
        { name: 'Business Management & ERP', url: `${TECH}/business-management-software` },
        { name: 'Billing & Invoicing', url: `${TECH}/billing-invoice-software` },
        { name: 'Inventory Management', url: `${TECH}/inventory-management-system` },
        { name: 'HR & Attendance', url: `${TECH}/employee-hr-management-system` },
        { name: 'Custom Web Application', url: `${TECH}/custom-web-application` },
      ],
    },
    {
      title: 'Websites & apps', icon: 'Smartphone', all: { label: 'All development services', url: TECH },
      links: [
        { name: 'Android & iOS Apps', url: `${TECH}/android-ios-app-development`, popular: true },
        { name: 'Business Websites', url: `${TECH}/business-website-development` },
        { name: 'E-commerce Websites', url: `${TECH}/e-commerce-website-development` },
        { name: 'UI/UX Design', url: `${TECH}/ui-ux-design` },
        { name: 'WhatsApp Integration', url: `${TECH}/whatsapp-integration` },
        { name: 'Payment Gateway', url: `${TECH}/payment-gateway-integration` },
      ],
    },
  ],
};

// Header menus: the Software menu is always available; the other groups come from the API.
export const headerMenus = (navigation) => [softwareMenu, ...navigation.filter((p) => p.key !== 'technology')];

export const howItWorks = [
  { title: 'Tell us your requirement', text: 'A software idea, a registration or a filing. A few details are enough.' },
  { title: 'Speak with an expert', text: 'We call you, understand your goal and recommend the right approach.' },
  { title: 'Get a clear scope and quote', text: 'You receive the features or document checklist, and the fee, before work starts.' },
  { title: 'We deliver and support', text: 'We build, file or register on your behalf and guide you on what comes next.' },
];

export const BLOG_CATEGORIES = ['Business', 'Startup', 'GST', 'Income Tax', 'MCA', 'Compliance', 'Technology'];

// Official contact details and social profiles. Blank ones are hidden across the site.
// Admin > Settings overrides these; filling them in here also puts them in the pre-built pages for search engines.
export const BRAND = {
  contact: {
    phone: '+91 94011 85549',
    email: 'info.nexluit.services@gmail.com',
    whatsapp: '+91 94011 85549',
    addressIndia: 'Somir Path, Adabari, North Jalukbari, Guwahati - 781014',
  },
  // The same address split up for search engines. Used only while the address above is not changed in Admin > Settings.
  postalAddress: { streetAddress: 'Somir Path, Adabari, North Jalukbari', addressLocality: 'Guwahati', addressRegion: 'Assam', postalCode: '781014' },
  social: { facebook: '', instagram: '', youtube: '', linkedin: '', x: '', threads: '' },
};

// Landing page for a navigation group. Software has its own page; the rest filter /services.
export const pillarUrl = (key) => (key === 'technology' ? PAGES.software.path : `/services?pillar=${key}`);

// "+91 98765 43210" -> "tel:+919876543210"
export const telHref = (phone) => `tel:${String(phone || '').replace(/[^+\d]/g, '')}`;

// WhatsApp click-to-chat link with an optional pre-filled message: "+91 98765 43210" -> https://wa.me/919876543210
export const waLink = (number, text) => {
  const digits = String(number || '').replace(/\D/g, '');
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};
