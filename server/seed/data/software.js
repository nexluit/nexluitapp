/**
 * Starter catalogue for Nexluit Services software products sold on subscription.
 * PRICES AND FEATURES ARE STARTING POINTS: review them against what each product really includes,
 * then adjust them in Admin > Software (seeding again never overwrites products that already exist).
 *
 * Prices are in rupees, before GST. Yearly = 10 x monthly (two months free).
 */
const plan = (key, name, tagline, monthly, setupFee, features, highlighted = false) => ({
  key, name, tagline, monthlyPrice: monthly, yearlyPrice: monthly * 10, setupFee, features, highlighted, enabled: true,
});
const row = (feature, basic, advanced, pro) => ({ feature, values: [basic, advanced, pro] });
const YES = '✓';
const NO = '—';

const commonFaqs = [
  { question: 'Is the software hosted for me?', answer: 'Yes. Every plan runs on secure cloud hosting managed by Nexluit Services, with SSL, daily backups, security updates and monitoring included. You do not need to buy a server.' },
  { question: 'Can I use my own domain and branding?', answer: 'Yes. We connect your domain (or a sub-domain) and apply your logo, colours and business details during setup.' },
  { question: 'How does billing work?', answer: 'The first payment covers the one-time setup fee plus your first month or year. After that you pay only the plan price each billing cycle, until you cancel.' },
  { question: 'Can I upgrade or cancel later?', answer: 'You can move to a higher plan at any time; the difference is adjusted from your next cycle. You can cancel before the next renewal date and you will not be charged again.' },
  { question: 'Who owns the data?', answer: 'You do. On request we export your data in a standard format, including when you cancel.' },
];

const commonSupport = [
  { title: 'Guided Onboarding & Setup', description: 'Branding, domain configuration, initial rules setup, and role-based team walkthrough.' },
  { title: 'Managed Cloud & Daily Backups', description: 'SSL-secured cloud deployment with automated daily backups and platform security updates.' },
  { title: 'Email, WhatsApp & Priority Support', description: 'Ongoing technical assistance by email, WhatsApp, or dedicated manager depending on plan tier.' },
];

export default [
  {
    name: 'MLM Software',
    slug: 'mlm-software',
    icon: 'Network',
    order: 1,
    tagline: 'Run your direct-selling network with automatic commissions, genealogy and e-wallet.',
    shortDescription: 'Complete direct-selling and network marketing platform: binary, unilevel and matrix plans, genealogy tree, automatic payouts, e-wallet, e-pins and member app.',
    overview: 'A ready-to-launch platform for direct-selling companies. Members register, buy products or packages and track their downline, while commissions, bonuses and payouts are calculated automatically according to your compensation plan. The admin panel gives you full control over members, products, KYC, payouts and reports.',
    problemStatement: 'Manual spreadsheet calculations for downlines, matching bonuses, TDS deductions, and payout requests quickly cause errors, delayed settlements, and member disputes as a network grows.',
    solutionSummary: 'A centralized direct-selling platform that automates genealogy tracking, rule-based commission runs, e-wallet ledger entries, e-pin workflows, and KYC/TDS compliance reporting.',
    idealFor: ['Direct-selling companies', 'Network marketing start-ups', 'Product-based distributor networks', 'Businesses moving off spreadsheets'],
    highlights: ['Binary, unilevel & matrix plans', 'Automatic commission engine', 'E-wallet, e-pins & payouts', 'KYC and TDS reports'],
    modules: [
      { title: 'Compensation plans', description: 'Binary, unilevel, matrix and level plans with configurable bonuses, capping and carry-forward.' },
      { title: 'Genealogy & team', description: 'Interactive genealogy tree, sponsor and placement tracking, downline reports.' },
      { title: 'E-wallet & payouts', description: 'Member wallets, withdrawal requests, payout approval and bank export.' },
      { title: 'E-pins & packages', description: 'Generate and transfer e-pins, sell joining packages and repurchase products.' },
      { title: 'KYC & compliance', description: 'Document upload and approval, TDS and admin charge deductions, statements.' },
      { title: 'Member panel', description: 'Mobile-friendly back office for members: income, team, orders, support tickets.' },
      { title: 'Shop & repurchase', description: 'Product catalogue, orders and repurchase income for product-based plans.' },
      { title: 'Reports & analytics', description: 'Joining, sales, payout and business-volume reports with CSV export.' },
    ],
    userRoles: [
      { role: 'Super Admin & Finance', summary: 'Full control over plan rules, capping, KYC verification, payout approvals, TDS reports, and product inventory.', permissions: ['Configure compensation plans & capping', 'Approve KYC & withdrawal requests', 'Generate TDS, payout & sales CSVs'] },
      { role: 'Distributor / Member', summary: 'Self-service back office to view genealogy tree, track commissions, request payouts, and place repurchase orders.', permissions: ['Interactive downline & sponsor view', 'E-wallet ledger & withdrawal requests', 'E-pin transfers & support tickets'] },
      { role: 'Operations / Franchise Desk', summary: 'Optional branch or stockist handling for e-pin distribution, order fulfillment, and member onboarding support.', permissions: ['Manage joining packages & orders', 'Issue/track e-pins', 'View regional sales volume'] },
    ],
    integrations: ['Payment Gateways (joining & repurchase on Pro)', 'SMS & WhatsApp Alerts (Advanced & Pro)', 'Bank Payout CSV Export', 'Custom Domain & White-Label Branding'],
    screenshots: [],
    supportOptions: commonSupport,
    techStack: ['Cloud hosted', 'Responsive web app', 'SSL secured', 'Daily backups'],
    plans: [
      plan('basic', 'Basic', 'For new networks getting started', 2999, 9999, [
        'One compensation plan (binary or unilevel)', 'Up to 1,000 members', 'Genealogy tree & member back office', 'E-wallet & manual payouts', 'E-pin generation', 'Email support',
      ]),
      plan('advanced', 'Advanced', 'For growing networks', 5999, 14999, [
        'Everything in Basic', 'Up to 10,000 members', 'Binary, unilevel or matrix plan', 'KYC approval & TDS deductions', 'Product shop & repurchase income', 'SMS / WhatsApp alerts integration', 'Priority email & WhatsApp support',
      ], true),
      plan('pro', 'Pro', 'For large and multi-plan networks', 9999, 24999, [
        'Everything in Advanced', 'Unlimited members', 'Hybrid / multiple compensation plans', 'Payment gateway for joining & orders', 'Android member app (white-label)', 'Custom reports & monthly changes', 'Dedicated account manager',
      ]),
    ],
    comparison: [
      row('Members', 'Up to 1,000', 'Up to 10,000', 'Unlimited'),
      row('Compensation plans', '1 (binary / unilevel)', '1 (any)', 'Multiple / hybrid'),
      row('Genealogy tree', YES, YES, YES),
      row('E-wallet & payouts', YES, YES, YES),
      row('E-pins', YES, YES, YES),
      row('KYC & TDS', NO, YES, YES),
      row('Product shop & repurchase', NO, YES, YES),
      row('SMS / WhatsApp alerts', NO, YES, YES),
      row('Payment gateway', NO, NO, YES),
      row('Member mobile app', NO, NO, YES),
      row('Support', 'Email', 'Priority', 'Dedicated manager'),
    ],
    complianceNote: 'Provided for lawful direct-selling businesses that follow the Consumer Protection (Direct Selling) Rules, 2021. Nexluit Services does not support pyramid or money-circulation schemes, which are prohibited in India.',
    faqs: [
      { question: 'Can you configure our exact compensation plan?', answer: 'Yes. During setup we configure your plan rules, bonuses and capping. Complex or hybrid plans are included in Pro; for Basic and Advanced we confirm the scope before you subscribe.' },
      ...commonFaqs,
    ],
    seo: { title: 'MLM Software on Subscription – Binary, Unilevel & Matrix | Nexluit Services', description: 'Cloud MLM software with automatic commissions, genealogy, e-wallet and payouts. Basic, Advanced and Pro monthly or yearly plans.' },
  },
  {
    name: 'Solar Vendor Management Software',
    slug: 'solar-vendor-management-software',
    icon: 'Sun',
    order: 2,
    tagline: 'Manage solar leads, site surveys, installations, subsidies and vendors in one place.',
    shortDescription: 'CRM and project management for solar EPC companies and vendors: leads, quotations, site surveys, installation tracking, PM Surya Ghar subsidy documents, inventory and AMC.',
    overview: 'Built for rooftop and commercial solar businesses. Track every customer from enquiry to commissioning: capture leads, schedule site surveys, send quotations, follow installation milestones, manage inventory and keep subsidy and net-metering paperwork organised. Field teams update progress from their phones.',
    problemStatement: 'Solar EPC teams lose leads and delay commissioning when site survey photos, system quotations, panel/inverter stock, DISCOM net-metering documents, and subsidy paperwork live in disconnected chats and folders.',
    solutionSummary: 'An end-to-end solar operations CRM connecting sales quotations, mobile field site surveys, installation milestones, subsidy/DISCOM document checklists, inventory, and post-installation AMC tickets.',
    idealFor: ['Solar EPC companies', 'Rooftop solar vendors & installers', 'Channel partners & distributors', 'Empanelled vendors handling subsidy cases'],
    highlights: ['Lead-to-commissioning pipeline', 'Site survey & installation tracking', 'Subsidy & net-metering documents', 'Inventory, AMC & service tickets'],
    modules: [
      { title: 'Leads & CRM', description: 'Capture enquiries, assign to sales staff, follow-ups and conversion tracking.' },
      { title: 'Quotations', description: 'System-size based quotations with branded PDF and approval tracking.' },
      { title: 'Site surveys', description: 'Survey checklists, photos and roof details captured by field staff.' },
      { title: 'Project tracking', description: 'Milestones from material dispatch to installation, inspection and commissioning.' },
      { title: 'Subsidy & net metering', description: 'Document checklist and status tracking for subsidy and DISCOM applications.' },
      { title: 'Inventory & vendors', description: 'Panels, inverters and BoS stock, purchase orders and vendor records.' },
      { title: 'AMC & service', description: 'Maintenance schedules, service tickets and warranty records.' },
      { title: 'Reports', description: 'Sales, installation, collection and staff performance reports.' },
    ],
    userRoles: [
      { role: 'Admin / EPC Owner', summary: 'Oversee sales pipeline, branch performance, inventory valuations, vendor purchase orders, and financial collections.', permissions: ['Multi-branch & role management', 'Purchase orders & stock approval', 'Revenue, collection & team analytics'] },
      { role: 'Sales & Quotation Team', summary: 'Capture leads, assign follow-ups, generate system-size PDF quotes, and convert orders.', permissions: ['Lead pipeline & follow-up reminders', 'Branded kW-based PDF quotations', 'Customer document collection'] },
      { role: 'Field Survey & Installation Staff', summary: 'Capture site survey checklists and roof photos from mobile and update installation/commissioning milestones.', permissions: ['Mobile site survey checklists & photos', 'Material dispatch & commissioning updates', 'AMC & service ticket resolution'] },
    ],
    integrations: ['WhatsApp / SMS Status Alerts (Advanced & Pro)', 'Branded PDF Quotation Engine', 'Subsidy & DISCOM Document Tracker', 'Multi-Branch & Dealer Portals (Pro)'],
    screenshots: [],
    supportOptions: commonSupport,
    techStack: ['Cloud hosted', 'Mobile-friendly for field staff', 'SSL secured', 'Daily backups'],
    plans: [
      plan('basic', 'Basic', 'For small installers', 1999, 4999, [
        'Up to 3 staff users', 'Leads, follow-ups & quotations', 'Site survey checklist', 'Project milestone tracking', 'Customer document storage', 'Email support',
      ]),
      plan('advanced', 'Advanced', 'For growing EPC teams', 3999, 7999, [
        'Everything in Basic', 'Up to 15 staff users', 'Subsidy & net-metering tracker', 'Inventory & purchase orders', 'AMC & service tickets', 'WhatsApp / SMS updates integration', 'Priority support',
      ], true),
      plan('pro', 'Pro', 'For multi-branch companies', 6999, 12999, [
        'Everything in Advanced', 'Unlimited staff users', 'Multi-branch & channel-partner logins', 'Vendor & dealer management', 'Custom fields, workflows & reports', 'Field staff Android app', 'Dedicated account manager',
      ]),
    ],
    comparison: [
      row('Staff users', 'Up to 3', 'Up to 15', 'Unlimited'),
      row('Leads & quotations', YES, YES, YES),
      row('Site surveys', YES, YES, YES),
      row('Project tracking', YES, YES, YES),
      row('Subsidy & net metering', NO, YES, YES),
      row('Inventory & purchase orders', NO, YES, YES),
      row('AMC & service tickets', NO, YES, YES),
      row('Branches & channel partners', NO, NO, YES),
      row('Field staff app', NO, NO, YES),
      row('Support', 'Email', 'Priority', 'Dedicated manager'),
    ],
    faqs: [
      { question: 'Does it work for PM Surya Ghar subsidy cases?', answer: 'Yes. The Advanced and Pro plans include a document checklist and status tracker for subsidy and net-metering applications, so each case’s paperwork stays in one place. Submissions on government portals are still made by you or your team.' },
      ...commonFaqs,
    ],
    seo: { title: 'Solar Vendor Management Software & Solar CRM | Nexluit Services', description: 'Solar CRM for EPC companies and vendors: leads, quotations, site surveys, installation, subsidy tracking, inventory and AMC. Monthly or yearly plans.' },
  },
  {
    name: 'Multivendor E-commerce Platform',
    slug: 'multivendor-ecommerce-platform',
    icon: 'Store',
    order: 3,
    tagline: 'Open your own marketplace where many sellers list and sell, and you earn commission.',
    shortDescription: 'Marketplace web app with seller onboarding, product approval, commission management, payment gateway, shipping integration, coupons and seller payouts.',
    overview: 'Start a marketplace like the big platforms, for your niche or city. Sellers register and manage their own products, stock and orders, customers shop from one storefront, and the platform automatically calculates your commission and each seller’s payout. Includes payments, shipping and marketing tools.',
    problemStatement: 'Building a multi-seller marketplace from scratch takes months of engineering across vendor onboarding, catalog moderation, split order tracking, commission settlements, and shipping reconciliation.',
    solutionSummary: 'A ready-to-launch multivendor marketplace combining a mobile-first buyer storefront, self-service seller dashboards, automated commission & payout tracking, payment gateways, and shipping integrations.',
    idealFor: ['Niche & local marketplaces', 'B2B wholesale portals', 'Brands onboarding resellers', 'Franchise & multi-store businesses'],
    highlights: ['Seller onboarding & dashboards', 'Commission & payout engine', 'Payment gateway & shipping', 'Coupons, reviews & SEO'],
    modules: [
      { title: 'Storefront', description: 'Fast, mobile-first shop with categories, search, filters, wishlist and reviews.' },
      { title: 'Seller panel', description: 'Seller registration, KYC, product listing, stock, orders and earnings.' },
      { title: 'Commission & payouts', description: 'Category or seller-wise commission, settlement reports and payout tracking.' },
      { title: 'Payments', description: 'Online payment gateway and cash on delivery with order-level reconciliation.' },
      { title: 'Shipping', description: 'Shipping rules, courier aggregator integration and order tracking.' },
      { title: 'Marketing', description: 'Coupons, flash sales, banners, SEO settings and abandoned-cart reminders.' },
      { title: 'Admin control', description: 'Product approval, seller management, returns, refunds and disputes.' },
      { title: 'Reports & GST', description: 'Sales, commission, tax and seller performance reports.' },
    ],
    userRoles: [
      { role: 'Marketplace Admin', summary: 'Approve sellers and listings, configure category commissions, resolve disputes, and manage settlements.', permissions: ['Seller KYC & catalog moderation', 'Commission rules & payout settlements', 'Returns, refunds, coupons & SEO'] },
      { role: 'Vendor / Seller', summary: 'Dedicated vendor dashboard to list products, manage inventory, process shipments, and track earnings.', permissions: ['Product & stock management', 'Order fulfillment & invoices', 'Earnings & settlement history'] },
      { role: 'Shopper / Buyer', summary: 'Browse multi-seller catalog, apply coupons, pay online or via COD, track orders, and submit reviews.', permissions: ['Unified cart across sellers', 'Order tracking & return requests', 'Wishlist & verified reviews'] },
    ],
    integrations: ['Payment Gateways (Razorpay, Cashfree, PhonePe)', 'Courier / Shipping Aggregators (Advanced & Pro)', 'WhatsApp Order Notifications (Advanced & Pro)', 'Multi-Currency & Multi-Language (Pro)'],
    screenshots: [],
    supportOptions: commonSupport,
    techStack: ['Cloud hosted', 'Mobile-first storefront', 'SSL secured', 'Daily backups'],
    plans: [
      plan('basic', 'Basic', 'Open your marketplace', 3499, 9999, [
        'Up to 25 sellers', 'Up to 2,000 products', 'Seller panel & product approval', 'Commission settings', 'Payment gateway & COD', 'Coupons & reviews', 'Email support',
      ]),
      plan('advanced', 'Advanced', 'Scale with more sellers', 6999, 14999, [
        'Everything in Basic', 'Up to 200 sellers', 'Up to 20,000 products', 'Courier / shipping aggregator integration', 'Seller payout reports', 'Abandoned-cart & WhatsApp notifications', 'Priority support',
      ], true),
      plan('pro', 'Pro', 'For large marketplaces', 11999, 24999, [
        'Everything in Advanced', 'Unlimited sellers & products', 'Customer Android app (white-label)', 'Multiple languages & currencies', 'Advanced analytics & custom reports', 'Custom features each month', 'Dedicated account manager',
      ]),
    ],
    comparison: [
      row('Sellers', 'Up to 25', 'Up to 200', 'Unlimited'),
      row('Products', 'Up to 2,000', 'Up to 20,000', 'Unlimited'),
      row('Payment gateway & COD', YES, YES, YES),
      row('Commission engine', YES, YES, YES),
      row('Coupons & reviews', YES, YES, YES),
      row('Shipping integration', NO, YES, YES),
      row('Seller payout reports', NO, YES, YES),
      row('WhatsApp notifications', NO, YES, YES),
      row('Customer mobile app', NO, NO, YES),
      row('Multi-language / currency', NO, NO, YES),
      row('Support', 'Email', 'Priority', 'Dedicated manager'),
    ],
    faqs: [
      { question: 'Which payment gateway is used?', answer: 'We integrate a gateway of your choice (for example Razorpay, Cashfree or PhonePe) using your own merchant account, so payments settle directly to you.' },
      ...commonFaqs,
    ],
    seo: { title: 'Multivendor E-commerce Marketplace Software | Nexluit Services', description: 'Run a multivendor marketplace with seller panel, commissions, payouts, payment gateway and shipping. Basic, Advanced and Pro subscription plans.' },
  },
  {
    name: 'E-learning Software',
    slug: 'e-learning-software',
    icon: 'GraduationCap',
    order: 4,
    tagline: 'Sell courses, run live classes and conduct tests on your own branded learning platform.',
    shortDescription: 'Learning management system for coaching institutes, schools and educators: recorded courses, live classes, tests, certificates, course sales and student app.',
    overview: 'Take your teaching online under your own brand. Upload recorded lectures and notes, schedule live classes, conduct quizzes and mock tests, and sell courses with online payments. Students learn on web or mobile, and you track progress, results and revenue from one dashboard.',
    problemStatement: 'Coaching institutes and educators struggle when video lectures live on generic platforms, live class links go out in chat groups, and fee tracking, mock tests, and certificates are handled in separate tools.',
    solutionSummary: 'A white-label Learning Management System combining course sales, protected recorded lessons, Zoom/Meet live batches, auto-graded mock tests, certificates, and student progress dashboards.',
    idealFor: ['Coaching institutes', 'Schools & colleges', 'Independent educators & creators', 'Corporate training teams'],
    highlights: ['Recorded & live classes', 'Tests, results & certificates', 'Course sales with payments', 'Student web & mobile access'],
    modules: [
      { title: 'Courses', description: 'Video lessons, PDFs and notes organised into courses, chapters and batches.' },
      { title: 'Live classes', description: 'Schedule live sessions via Zoom / Google Meet integration with attendance.' },
      { title: 'Tests & quizzes', description: 'Question bank, timed mock tests, auto-evaluation and rank lists.' },
      { title: 'Certificates', description: 'Auto-generated completion certificates with verification.' },
      { title: 'Course sales', description: 'Paid and free courses, coupons, bundles and online payments.' },
      { title: 'Student portal', description: 'Progress tracking, doubts, announcements and downloads.' },
      { title: 'Instructor panel', description: 'Multiple teachers with their own courses, batches and reports.' },
      { title: 'Reports', description: 'Enrolments, revenue, test performance and engagement analytics.' },
    ],
    userRoles: [
      { role: 'Institute Admin', summary: 'Manage courses, instructors, student batches, coupon pricing, revenue reports, and branch access.', permissions: ['Catalog, pricing & bundle setup', 'Instructor & batch assignments', 'Enrolment & revenue analytics'] },
      { role: 'Instructor / Faculty', summary: 'Upload video modules and PDFs, schedule live classes, build question banks, and monitor batch attendance.', permissions: ['Lesson & note publishing', 'Live session & attendance management', 'Quiz & test evaluation'] },
      { role: 'Student / Learner', summary: 'Access enrolled courses across web/mobile, attend live classes, attempt mock tests, and download verified certificates.', permissions: ['Course player & progress tracking', 'Timed tests & rank reports', 'Doubts & completion certificates'] },
    ],
    integrations: ['Online Payment Gateways (course sales & bundles)', 'Zoom & Google Meet Live Classes (Advanced & Pro)', 'Protected Cloud Video Streaming (Advanced)', 'White-Label Student Android App (Pro)'],
    screenshots: [],
    supportOptions: commonSupport,
    techStack: ['Cloud hosted', 'Web + mobile friendly', 'SSL secured', 'Daily backups'],
    plans: [
      plan('basic', 'Basic', 'For individual educators', 2499, 4999, [
        'Up to 500 students', 'Recorded courses & notes', 'Quizzes & tests', 'Course sales with payment gateway', 'Completion certificates', 'Email support',
      ]),
      plan('advanced', 'Advanced', 'For coaching institutes', 4999, 9999, [
        'Everything in Basic', 'Up to 5,000 students', 'Live classes (Zoom / Meet integration)', 'Batches, attendance & announcements', 'Up to 10 instructors', 'Video protection (no direct download)', 'Priority support',
      ], true),
      plan('pro', 'Pro', 'For large institutes & academies', 8999, 14999, [
        'Everything in Advanced', 'Unlimited students & instructors', 'Student Android app (white-label)', 'Advanced test series with rank analytics', 'Multi-branch / franchise support', 'Custom reports & integrations', 'Dedicated account manager',
      ]),
    ],
    comparison: [
      row('Students', 'Up to 500', 'Up to 5,000', 'Unlimited'),
      row('Instructors', '1', 'Up to 10', 'Unlimited'),
      row('Recorded courses', YES, YES, YES),
      row('Tests & certificates', YES, YES, YES),
      row('Course sales', YES, YES, YES),
      row('Live classes', NO, YES, YES),
      row('Batches & attendance', NO, YES, YES),
      row('Student mobile app', NO, NO, YES),
      row('Test series & rank analytics', NO, NO, YES),
      row('Support', 'Email', 'Priority', 'Dedicated manager'),
    ],
    faqs: [
      { question: 'Where are videos stored?', answer: 'Videos are stored on secure cloud storage and streamed to logged-in students. Storage needs depend on your content; we confirm a suitable storage allowance during setup.' },
      ...commonFaqs,
    ],
    seo: { title: 'E-learning Software & LMS on Subscription | Nexluit Services', description: 'Branded e-learning platform with courses, live classes, tests, certificates and course sales. Monthly or yearly Basic, Advanced and Pro plans.' },
  },
];
