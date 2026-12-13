// Static site content (copy + links). Service and product data always comes from the API.
// Also read by scripts/prerender.js at build time, so keep this file free of browser-only code.

export const SITE_NAME = 'Nexluit Services';
export const TAGLINE = 'Software · Registration · Compliance';

// Title and description of every fixed page: used by <Seo> in the browser and by the prerendered HTML.
export const PAGES = {
  home: {
    path: '/',
    title: 'Nexluit Services | Custom Software, Web & Mobile App Development',
    description: 'Nexluit Services builds custom software, websites and mobile apps, and offers ready-made MLM, multivendor e-commerce, solar vendor and e-learning software.',
  },
  customSoftware: {
    path: '/custom-software-development',
    title: 'Custom Software Development Company in India | Nexluit Services',
    description: 'Custom software, CRM, ERP, billing, inventory, web and mobile app development built around your workflow. Get a clear scope and quote before work starts.',
  },
  software: {
    path: '/software',
    title: 'Ready-Made Business Software on Subscription | Nexluit Services',
    description: 'MLM, solar vendor management, multivendor e-commerce and e-learning software on monthly or yearly plans, with hosting, updates and support included.',
  },
  services: {
    path: '/services',
    title: 'All Services: Software, Registration & Compliance | Nexluit Services',
    description: 'Browse every service from Nexluit Services: software and app development, company registration, GST, income tax, MCA compliance, licences and ISO.',
  },
  about: {
    path: '/about',
    title: 'About Nexluit Services | Technology & Business Services Company',
    description: 'Nexluit Services is a technology company that builds business software and supports companies with registration, tax, legal and compliance services.',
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

// Custom software: homepage grid and the /custom-software-development page. `to` points at the detailed service page.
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
  { title: 'Your brand, your domain', text: 'Your logo, colours and domain on every screen your customers use.', icon: 'BadgeCheck' },
  { title: 'Web and mobile together', text: 'One team builds the website, the admin panel and the Android and iOS apps.', icon: 'Smartphone' },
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

// Landing page for a navigation group. Software development has its own page; the rest filter /services.
export const pillarUrl = (key) => (key === 'technology' ? PAGES.customSoftware.path : `/services?pillar=${key}`);

// "+91 98765 43210" -> "tel:+919876543210"
export const telHref = (phone) => `tel:${String(phone || '').replace(/[^+\d]/g, '')}`;

// WhatsApp click-to-chat link with an optional pre-filled message: "+91 98765 43210" -> https://wa.me/919876543210
export const waLink = (number, text) => {
  const digits = String(number || '').replace(/\D/g, '');
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};
