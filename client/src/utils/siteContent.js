// Static site content (copy + links). Service and product data always comes from the API,
// with structured fallbacks so pages render immediately and prerendered HTML stays rich.
// Also read by scripts/prerender.js at build time, so keep this file free of browser-only code.

export const SITE_NAME = 'Nexluit Services';
export const TAGLINE = 'Software Engineering · AI Automation · Business Compliance';

// Title and description of every fixed page: used by <Seo> in the browser and by the prerendered HTML.
export const PAGES = {
  home: {
    path: '/',
    title: 'B2B Custom Software, SaaS Platforms & Business Compliance | Nexluit Services',
    description: 'Nexluit Services engineers custom business software, web & mobile apps, AI automation, and ready-made platforms alongside company registration, tax and compliance services.',
  },
  softwareDevelopment: {
    path: '/software-development',
    title: 'Custom Software, ERP, CRM, Web & Mobile App Development | Nexluit Services',
    description: 'End-to-end custom software development: ERP, CRM, billing, inventory, HRMS, web & mobile apps, AI automation, API integration, UI/UX design and maintenance.',
  },
  software: {
    path: '/software',
    title: 'Ready-Made Software Products & Platforms | Nexluit Services',
    description: 'Explore Nexluit ready-made B2B platforms: MLM Management Software, Solar Vendor Management, Multivendor E-commerce and E-learning LMS — demo & custom quote available.',
  },
  pricing: {
    path: '/pricing',
    title: 'Software Subscription Plans & Pricing | Nexluit Services',
    description: 'Monthly and yearly plans for MLM, solar vendor, multivendor e-commerce and e-learning software. Hosting, backups, updates and support included.',
  },
  hosting: {
    path: '/website-hosting',
    title: 'Website Hosting Help: Web, Cloud, VPS & Email | Nexluit Services',
    description: 'Free advice on choosing web, cloud or VPS hosting and business email, with help on discounts, domain setup and moving your website.',
  },
  portfolio: {
    path: '/portfolio',
    title: 'Portfolio & Solution Architecture | Nexluit Services',
    description: 'Explore Nexluit Services software architectures, platform blueprints and engineering standards across custom web apps, SaaS platforms and business automation.',
  },
  services: {
    path: '/services',
    title: 'Business Services: Registration, Tax, MCA & Licences | Nexluit Services',
    description: 'Complete business registration and compliance services in India: Private Limited, LLP, OPC, NGO, GST, Income Tax, MCA/ROC, Startup India, MSME, FSSAI and ISO.',
  },
  about: {
    path: '/about',
    title: 'About Nexluit Services | B2B Technology & Business Services',
    description: 'Nexluit Services operates two specialized divisions: Technology & Software Solutions and Business Registration & Compliance for growing companies and startups.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Nexluit Services | Software Quote or Registration Consultation',
    description: 'Discuss your custom software project, book a product demo, or request company registration and compliance support from Nexluit Services.',
  },
  expert: {
    path: '/talk-to-an-expert',
    title: 'Talk to an Expert | Nexluit Services',
    description: 'Speak with our software architects or compliance specialists. Share your requirement for a clear scope, checklist and quotation.',
  },
  calendar: {
    path: '/compliance-calendar',
    title: 'Statutory Compliance Calendar: GST, TDS, ITR & MCA Due Dates',
    description: 'Track monthly and annual Indian compliance due dates for GSTR-1, GSTR-3B, TDS, advance tax, ITR, MCA ROC filings (AOC-4, MGT-7) and PF/ESI.',
  },
  faq: {
    path: '/faq',
    title: 'Frequently Asked Questions | Nexluit Services',
    description: 'Answers to common questions about custom software development, ready-made platforms, business registration, compliance and support at Nexluit Services.',
  },
  blog: {
    path: '/blog',
    title: 'Guides on Software, Business Registration & Compliance | Nexluit Services',
    description: 'Practical guides on business software, starting a company, GST, income tax, MCA compliance and licences.',
  },
};

export const DIVISIONS = [
  {
    key: 'technology',
    tag: 'Division 01 · Technology & Software Solutions',
    title: 'Custom Software, AI & Ready-Made Platforms',
    description: 'Engineering tailored ERP, CRM, billing, web and mobile applications, AI workflow automation, and white-label B2B software platforms.',
    icon: 'MonitorSmartphone',
    items: ['Custom ERP, CRM & Billing', 'Web & Android/iOS Apps', 'AI Automation & Chatbots', 'Ready-Made B2B Platforms'],
    primaryCta: { label: 'Explore Software Development', to: '/software-development' },
    secondaryCta: { label: 'View Products', to: '/software' },
  },
  {
    key: 'compliance',
    tag: 'Division 02 · Business Registration & Compliance',
    title: 'Incorporation, Tax & Regulatory Filings',
    description: 'Structured entity registration and recurring statutory compliance for founders, SMEs, NGOs and growing enterprises across India.',
    icon: 'Building2',
    items: ['Pvt Ltd, LLP, OPC & NGO', 'GST & Income Tax Filings', 'MCA / ROC Annual Compliance', 'MSME, Startup India & FSSAI'],
    primaryCta: { label: 'Explore Business Services', to: '/services?pillar=registration' },
    secondaryCta: { label: 'Compliance Calendar', to: '/compliance-calendar' },
  },
];

export const INDUSTRIES = [
  { title: 'Solar & Renewable EPC', text: 'Lead-to-commissioning CRM, site surveys, kW quotations, subsidy document tracking and AMC service desks.', icon: 'Sun', to: '/software/solar-vendor-management-software' },
  { title: 'Retail & Multivendor Commerce', text: 'Multi-seller storefronts, vendor KYC, split commission engines, courier integrations and GST-ready billing.', icon: 'Store', to: '/software/multivendor-ecommerce-platform' },
  { title: 'Coaching & EdTech', text: 'Branded learning portals with video protection, live classes, timed mock tests, certificates and student apps.', icon: 'GraduationCap', to: '/software/e-learning-software' },
  { title: 'Direct-Selling Networks', text: 'Automated binary/unilevel/matrix payouts, genealogy trees, e-wallets, e-pins and KYC/TDS compliance reporting.', icon: 'Network', to: '/software/mlm-software' },
  { title: 'Manufacturing & Distribution', text: 'Custom ERP modules connecting multi-warehouse stock, purchase orders, GST invoicing and dealer portals.', icon: 'Package', to: '/services/website-app-development/inventory-management-system' },
  { title: 'Startups & Service Businesses', text: 'Entity incorporation, DPIIT Startup India & GST setup alongside custom web portals, CRMs and mobile apps.', icon: 'Rocket', to: '/software-development' },
];

export const values = [
  { title: 'Built around your workflow', text: 'We map your operational process first, then architect the software or service structure around it.', icon: 'Workflow' },
  { title: 'Written scope before work starts', text: 'You receive clear deliverables, milestones, document checklists and a transparent quote before committing.', icon: 'ClipboardCheck' },
  { title: 'Two focused divisions, one partner', text: 'Dedicated engineering and professional compliance teams coordinate seamlessly without mixing roles.', icon: 'Building2' },
  { title: 'Milestone demos you can review', text: 'Working software builds at every sprint and stage-by-stage updates for regulatory filings.', icon: 'MonitorSmartphone' },
  { title: 'Support & maintenance after launch', text: 'Managed hosting, bug fixes, feature iterations, renewals and recurring filings continue post-delivery.', icon: 'Headset' },
  { title: 'Remote delivery across India & globally', text: 'Structured online discovery, digital documentation and transparent milestone tracking from anywhere.', icon: 'Globe2' },
];

const TECH = '/services/website-app-development';
export const softwareSolutions = [
  { title: 'Custom ERP & Business Systems', text: 'Unify sales, purchases, staff, accounts and executive reporting in one tailored platform.', icon: 'LayoutDashboard', featured: 'erp', to: `${TECH}/business-management-software` },
  { title: 'CRM & Lead Management', text: 'Capture enquiries from web, WhatsApp and calls, assign follow-ups and track sales pipelines.', icon: 'Users', to: `${TECH}/crm-development` },
  { title: 'Billing & Inventory Software', text: 'GST-ready invoicing, real-time stock control, vendor POs and payment reconciliation.', icon: 'Receipt', to: `${TECH}/billing-invoice-software` },
  { title: 'E-commerce & Marketplaces', text: 'Custom online stores and vendor portals with catalogues, payments, shipping and order flows.', icon: 'ShoppingCart', to: `${TECH}/e-commerce-website-development` },
  { title: 'Android & iOS Mobile Apps', text: 'Customer, field-service and delivery partner mobile applications built for reliability.', icon: 'Smartphone', to: `${TECH}/android-ios-app-development` },
  { title: 'HRMS & Attendance Systems', text: 'Employee records, attendance logs, leave workflows and payroll-ready reporting online.', icon: 'ClipboardCheck', to: `${TECH}/employee-hr-management-system` },
  { title: 'Web Applications & Portals', text: 'Fast, secure corporate websites and authenticated client, vendor or partner web portals.', icon: 'Globe', to: `${TECH}/custom-web-application` },
  { title: 'AI, API & UI/UX Engineering', text: 'Payment gateways, WhatsApp Business APIs, AI assistants, wireframes and long-term AMC.', icon: 'Plug', featured: 'ai', to: `${TECH}/api-integration` },
];

export const customDeliveryLifecycle = [
  { title: 'Discovery', text: 'Stakeholder call to map business goals, bottlenecks, user roles and success criteria.' },
  { title: 'Requirements & Scope', text: 'Detailed functional specification, architecture plan, timeline and written quotation.' },
  { title: 'Wireframes & UI/UX', text: 'Interactive screen flows and clean interface designs reviewed and approved by you.' },
  { title: 'Milestone Development', text: 'Clean frontend, backend API and database engineering with regular staging demos.' },
  { title: 'QA & Security Testing', text: 'Cross-device responsiveness, input validation, role permissions and edge-case testing.' },
  { title: 'Deployment & Training', text: 'Production launch, domain/SSL setup, data import and live onboarding for your team.' },
  { title: 'Hosting & Maintenance', text: 'Ongoing monitoring, backups, security patches, SLA support and future enhancements.' },
];

export const ENGINEERING_BLUEPRINTS = [
  {
    slug: 'solar-epc-operations-platform',
    category: 'Ready-Made Platform Architecture',
    title: 'Solar EPC Lead-to-Commissioning CRM',
    problem: 'Solar vendors struggle with scattered site survey photos, manual kW quotes, DISCOM paperwork and untracked AMC tickets.',
    solution: 'Centralized web CRM + mobile field workflow covering lead capture, PDF quotations, survey checklists, installation milestones, subsidy tracking and inventory.',
    stack: ['React', 'Node.js / REST API', 'MongoDB', 'Role-Based Access', 'PDF Quotation Engine'],
    to: '/software/solar-vendor-management-software',
  },
  {
    slug: 'multivendor-marketplace-engine',
    category: 'Ready-Made Platform Architecture',
    title: 'Multivendor Marketplace & Payout Engine',
    problem: 'Niche marketplaces need vendor onboarding, catalog moderation, split order tracking and automated commission reconciliation.',
    solution: 'Unified buyer storefront, self-service vendor dashboards, category commission rules, payment gateway checkout and courier shipping integration.',
    stack: ['Mobile-First Storefront', 'Vendor Portal', 'Commission Ledger', 'Payment & Shipping APIs'],
    to: '/software/multivendor-ecommerce-platform',
  },
  {
    slug: 'direct-selling-commission-core',
    category: 'Ready-Made Platform Architecture',
    title: 'Direct-Selling Genealogy & Commission Core',
    problem: 'Growing direct-selling teams outgrow manual spreadsheets for binary/unilevel trees, capping rules, TDS deductions and wallet payouts.',
    solution: 'Automated commission calculation engine, interactive genealogy tree, e-wallet & e-pin workflows, KYC approvals and exportable TDS/payout registers.',
    stack: ['Compensation Engine', 'Genealogy Tree', 'E-Wallet & E-Pins', 'KYC & TDS Reports'],
    to: '/software/mlm-software',
  },
  {
    slug: 'white-label-lms-academy',
    category: 'Ready-Made Platform Architecture',
    title: 'White-Label LMS & Assessment Platform',
    problem: 'Institutes juggling video links, WhatsApp groups, manual attendance and external test tools deliver fragmented student experiences.',
    solution: 'Branded learning portal with structured video courses, Zoom/Meet live batches, timed mock tests, auto-grading and verifiable certificates.',
    stack: ['Course Player', 'Live Class Integration', 'Timed Mock Tests', 'Online Payments'],
    to: '/software/e-learning-software',
  },
];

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
  { title: 'Discover', text: 'We map your workflow, user roles and business goals on a discovery call.', deliverable: 'Workflow map' },
  { title: 'Scope & quote', text: 'You receive clear modules, milestones and a written quote before work starts.', deliverable: 'Written scope & quote' },
  { title: 'Design', text: 'Wireframes and UI screens are approved by your team before coding.', deliverable: 'Approved UI screens' },
  { title: 'Develop & demo', text: 'We engineer in milestones and share working staging builds for review.', deliverable: 'Working staging build' },
  { title: 'Go live & support', text: 'Testing, cloud deployment, staff training and ongoing maintenance.', deliverable: 'Live system & training' },
];

export const softwareFaqs = [
  { question: 'What does custom software development mean?', answer: 'It means building an application around the way your business already works, instead of changing your process to suit an off-the-shelf product. It can be a web application, a mobile app or both.' },
  { question: 'Should I choose custom software or a ready-made platform?', answer: 'Choose a ready-made platform when your need is standard and you want to launch quickly. Choose custom software when your workflow is unique, or when you need specific features, integrations or reports.' },
  { question: 'What does AI-powered software mean?', answer: 'It is business software with AI doing specific jobs inside it, such as answering customer questions, reading invoices, ranking leads or forecasting stock. It works from your own data, and your team approves anything important.' },
  { question: 'Can you add AI to the software we already use?', answer: 'Often, yes. If your current software has an API or we can access its data, we can connect AI features to it. We review the system first and tell you what is practical.' },
  { question: 'How much does custom software cost?', answer: 'The cost depends on the number of features, user roles, integrations and platforms. After a short discussion we share a written scope and quote, and work starts only after you approve it.' },
  { question: 'How long does a project take?', answer: 'It depends on the scope. We plan the work in milestones and agree the timeline with you before development begins, so the most important features can go live first.' },
  { question: 'Who owns the source code?', answer: 'Ownership terms are agreed in the project contract. We discuss this with you before the project starts.' },
  { question: 'Do you provide hosting and support after launch?', answer: 'Yes. We can deploy, host, secure and maintain the application, and add new features as your business grows.' },
  { question: 'Can you improve or take over existing software?', answer: 'Yes, in many cases. We review the current code and infrastructure first, then advise whether to improve it, integrate it or rebuild it.' },
];

export const softwareValues = [
  { title: 'Built around your workflow', text: 'We study how your business works first, then design the software around it.', icon: 'Workflow' },
  { title: 'Clear scope before work starts', text: 'You get the features, milestones and quote in writing before you commit.', icon: 'ClipboardCheck' },
  { title: 'Progress you can see', text: 'You see working software at every milestone, not only at the end.', icon: 'MonitorSmartphone' },
  { title: 'AI tested on your data', text: 'We try each AI feature on your real examples first, so you see how accurate it is.', icon: 'Sparkles' },
  { title: 'Your brand, your domain', text: 'Your logo, colours and domain on every screen your customers use.', icon: 'BadgeCheck' },
  { title: 'Support after launch', text: 'Hosting, updates, fixes and new features continue after launch day.', icon: 'Headset' },
];

export const softwareProducts = [
  { slug: 'mlm-software', name: 'MLM Software', icon: 'Network', tagline: 'Run your direct-selling network with automatic commissions, genealogy and e-wallet.', shortDescription: 'Direct-selling and network marketing platform with genealogy tree, automatic payouts, e-wallet and member app.', highlights: ['Binary, unilevel & matrix plans', 'Automatic commission engine', 'E-wallet, e-pins & payouts', 'KYC and TDS reports'] },
  { slug: 'solar-vendor-management-software', name: 'Solar Vendor Management Software', icon: 'Sun', tagline: 'Manage solar leads, site surveys, installations, subsidies and vendors in one place.', shortDescription: 'Leads, quotations, site surveys, installations, subsidy documents and AMC for solar companies.', highlights: ['Lead-to-commissioning pipeline', 'Site survey & installation tracking', 'Subsidy & net-metering documents', 'Inventory, AMC & service tickets'] },
  { slug: 'multivendor-ecommerce-platform', name: 'Multivendor E-commerce Platform', icon: 'Store', tagline: 'Open your own marketplace where many sellers list and sell, and you earn commission.', shortDescription: 'Your own marketplace web app, where many sellers list and sell and you earn commission.', highlights: ['Seller onboarding & dashboards', 'Commission & payout engine', 'Payment gateway & shipping', 'Coupons, reviews & SEO'] },
  { slug: 'e-learning-software', name: 'E-learning Software', icon: 'GraduationCap', tagline: 'Sell courses, run live classes and conduct tests on your own branded learning platform.', shortDescription: 'Sell courses, run live classes and conduct tests on your own branded learning platform.', highlights: ['Recorded & live classes', 'Tests, results & certificates', 'Course sales with payments', 'Student web & mobile access'] },
];

export const softwareDevelopmentMenu = {
  key: 'software-development',
  name: 'Software Development',
  icon: 'Code2',
  exploreUrl: '/software-development',
  exploreLabel: 'All software development',
  description: 'Custom software, ERP, CRM, web & mobile apps, AI automation and API integrations built around your operations.',
  columns: [
    {
      title: 'Custom Business Software',
      icon: 'LayoutDashboard',
      all: { label: 'Explore custom builds', url: '/software-development' },
      links: [
        { name: 'Custom Business Software & ERP', url: `${TECH}/business-management-software`, popular: true },
        { name: 'CRM & Lead Management', url: `${TECH}/crm-development`, popular: true },
        { name: 'Billing & Invoicing Software', url: `${TECH}/billing-invoice-software` },
        { name: 'Inventory Management System', url: `${TECH}/inventory-management-system` },
        { name: 'HRMS & Attendance System', url: `${TECH}/employee-hr-management-system` },
        { name: 'Custom Web Applications', url: `${TECH}/custom-web-application` },
      ],
    },
    {
      title: 'Web, Mobile & UI/UX',
      icon: 'Smartphone',
      all: { label: 'All web & mobile services', url: TECH },
      links: [
        { name: 'Android & iOS App Development', url: `${TECH}/android-ios-app-development`, popular: true },
        { name: 'Marketplace & E-commerce', url: `${TECH}/e-commerce-website-development` },
        { name: 'Business & Corporate Websites', url: `${TECH}/business-website-development` },
        { name: 'UI/UX Design & Wireframing', url: `${TECH}/ui-ux-design` },
        { name: 'API & Payment Integrations', url: `${TECH}/api-integration` },
        { name: 'Website & App Maintenance', url: `${TECH}/website-maintenance-support` },
      ],
    },
    {
      title: 'AI Automation Solutions',
      icon: 'Bot',
      all: { label: 'See AI in practice', url: '/software-development#ai' },
      links: [
        { name: 'AI Chatbots (Web & WhatsApp)', url: `${TECH}/ai-chatbot-development`, popular: true },
        { name: 'AI Document Processing (OCR)', url: `${TECH}/ai-document-processing` },
        { name: 'AI Lead Scoring & Sales Assistant', url: `${TECH}/ai-lead-scoring-sales-assistant` },
        { name: 'AI Forecasting & Analytics', url: `${TECH}/ai-forecasting-analytics` },
        { name: 'AI Workflow Automation', url: `${TECH}/ai-workflow-automation` },
        { name: 'Add AI to Existing Software', url: `${TECH}/ai-integration` },
      ],
    },
  ],
};

export const productsMenu = {
  key: 'products',
  name: 'Products',
  icon: 'Rocket',
  exploreUrl: '/software',
  exploreLabel: 'See all products',
  description: 'Ready-made, white-label B2B platforms with managed cloud hosting, training and dedicated support.',
  columns: [
    {
      title: 'Flagship Platforms',
      icon: 'Rocket',
      all: { label: 'All ready-made products', url: '/software#ready-made' },
      links: softwareProducts.map((p) => ({ name: p.name, url: `/software/${p.slug}`, popular: p.slug === 'solar-vendor-management-software' })),
    },
    {
      title: 'Plans & Support',
      icon: 'ShieldCheck',
      all: { label: 'See plans and pricing', url: '/pricing' },
      links: [
        { name: 'Subscription Plans & Pricing', url: '/pricing', popular: true },
        { name: 'Compare Ready-Made vs Custom', url: '/software#compare' },
        { name: 'Request a Live Demo', url: '/talk-to-an-expert' },
        { name: 'Enterprise & Source-Code Licence', url: '/pricing#enterprise' },
      ],
    },
  ],
};

// Columns of the Business Services menu, by the subcategory names used in the database.
// A column can join two subcategories when both live on the same category page.
const BUSINESS_COLUMNS = [
  { title: 'Company Registration', from: ['Company & Firm Registration'] },
  { title: 'Startup & MSME', from: ['Startup & Business Registrations'], icon: 'Rocket' },
  { title: 'GST', from: ['GST Services'], icon: 'Receipt' },
  { title: 'Income Tax', from: ['Income Tax Services'], icon: 'Calculator' },
  { title: 'MCA & Annual Filing', from: ['Annual Compliance'], icon: 'CalendarCheck' },
  { title: 'NGO, Society & Trust', from: ['NGO Registration'], icon: 'HeartHandshake' },
  { title: 'FSSAI & Import Export', from: ['FSSAI', 'Import & Export'], each: 2 },
  { title: 'ISO Certification', from: ['ISO Certification'], icon: 'BadgeCheck' },
];

export const buildBusinessServicesMenu = (navigation = []) => {
  const compliancePillars = navigation.filter((p) => p.key !== 'technology');
  const all = compliancePillars.flatMap((p) => p.columns || []);
  const cols = BUSINESS_COLUMNS.flatMap(({ title, from, icon, each = 4 }) => {
    const parts = from.map((name) => all.find((c) => c.title === name)).filter(Boolean);
    if (!parts.length) return [];
    const { category } = parts[0];
    return [{
      key: title,
      title,
      icon: icon || category.icon,
      links: parts.flatMap((c) => c.links.slice(0, each)),
      all: { label: 'View all', url: `/services/${category.slug}` },
    }];
  });

  return {
    key: 'business-services',
    name: 'Business Services',
    icon: 'Building2',
    exploreUrl: '/services',
    exploreLabel: 'Browse all business services',
    description: 'Company registration, startup & NGO filings, GST, income tax, MCA/ROC compliance, FSSAI and ISO certifications.',
    columns: cols.length ? cols : [
      { title: 'Registration & Startups', icon: 'Building2', all: { label: 'View registrations', url: '/services?pillar=registration' }, links: [{ name: 'Business Registration', url: '/services/business-registration' }, { name: 'NGO, Society & Trust', url: '/services/ngo-society-trust' }, { name: 'Startup, MSME & ISO', url: '/services/startup-msme-iso' }] },
      { title: 'Tax & MCA Compliance', icon: 'Receipt', all: { label: 'View tax & MCA', url: '/services?pillar=tax-compliance' }, links: [{ name: 'GST & Income Tax', url: '/services/gst-income-tax' }, { name: 'MCA / ROC Compliance', url: '/services/mca-roc-compliance' }, { name: 'Statutory Compliance Calendar', url: '/compliance-calendar', popular: true }] },
      { title: 'Licences & ISO', icon: 'BadgeCheck', all: { label: 'View licences', url: '/services?pillar=licences-iso' }, links: [{ name: 'FSSAI & Import/Export', url: '/services/fssai-import-export' }, { name: 'Professional Services (CA/CS)', url: '/services/professional-services' }] },
    ],
  };
};

// Small dropdown for everything about the company itself.
export const companyMenu = {
  key: 'company',
  name: 'Company',
  links: [
    { name: 'About us', text: 'Who we are and how we work', url: '/about', icon: 'Building2' },
    { name: 'Portfolio', text: 'Platforms and blueprints', url: '/portfolio', icon: 'Briefcase' },
    { name: 'Website hosting', text: 'Free help choosing a plan', url: '/website-hosting', icon: 'Globe' },
    { name: 'Blog', text: 'Business and technology guides', url: '/blog', icon: 'FileText' },
    { name: 'Compliance calendar', text: 'GST, tax and MCA due dates', url: '/compliance-calendar', icon: 'CalendarCheck' },
    { name: 'FAQ', text: 'Answers to common questions', url: '/faq', icon: 'MessagesSquare' },
  ],
};

// The three large menus, shared by the header and the mobile drawer.
export const headerMenus = (navigation) => [
  softwareDevelopmentMenu,
  productsMenu,
  buildBusinessServicesMenu(navigation),
];

export const howItWorks = [
  { title: 'Tell us your requirement', text: 'A software idea, a registration or a filing. A few details are enough.' },
  { title: 'Speak with an expert', text: 'We call you, understand your goal and recommend the right approach.' },
  { title: 'Get a clear scope and quote', text: 'You receive the features or document checklist, and the fee, before work starts.' },
  { title: 'We deliver and support', text: 'We build, file or register on your behalf and guide you on what comes next.' },
];

export const BLOG_CATEGORIES = ['Business', 'Technology'];

export const BRAND = {
  contact: {
    phone: '+91 94011 85549',
    email: 'info.nexluit.services@gmail.com',
    whatsapp: '+91 94011 85549',
    addressIndia: 'Somir Path, Adabari, North Jalukbari, Guwahati - 781014',
  },
  postalAddress: { streetAddress: 'Somir Path, Adabari, North Jalukbari', addressLocality: 'Guwahati', addressRegion: 'Assam', postalCode: '781014' },
  social: { facebook: '', instagram: '', youtube: '', linkedin: '', x: '', threads: '' },
};

export const pillarUrl = (key) => {
  if (key === 'technology' || key === 'software-development') return PAGES.softwareDevelopment.path;
  if (key === 'products') return PAGES.software.path;
  if (key === 'business-services') return '/services';
  return `/services?pillar=${key}`;
};

export const telHref = (phone) => `tel:${String(phone || '').replace(/[^+\d]/g, '')}`;

export const waLink = (number, text) => {
  const digits = String(number || '').replace(/\D/g, '');
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};
