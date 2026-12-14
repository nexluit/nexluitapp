// Content of the website hosting page. Also read by scripts/prerender.js, so keep it free of browser-only code.
// Do not publish the Hostinger referral link or code here: their referral agreement forbids it on commercial websites.
export const HOSTING_SERVICE = { name: 'Website hosting advice' };

export const hostingTypes = [
  { title: 'Web hosting', icon: 'Globe', fit: 'New and small business websites', text: 'Simple and low cost. Suits company profiles, blogs and portfolios.' },
  { title: 'Cloud hosting', icon: 'TrendingUp', fit: 'Online stores and busy websites', text: 'More speed and dedicated resources for sites where visitors and orders are growing.' },
  { title: 'VPS hosting', icon: 'Code2', fit: 'Custom software, ERP and CRM', text: 'Your own virtual server with full control, for applications with special requirements.' },
  { title: 'Business email', icon: 'MessagesSquare', fit: 'Every business with a domain', text: 'Professional addresses such as sales@yourcompany.com instead of a free mailbox.' },
];

export const hostingSteps = [
  { title: 'Tell us about your website', text: 'What it does, how many visitors you expect and what you use today.' },
  { title: 'Get a recommendation', text: 'We suggest the type and size of plan, and tell you about any discount you can use.' },
  { title: 'You buy the plan', text: 'The account, domain and hosting stay in your own name.' },
  { title: 'We set it up, if you want', text: 'Domain, SSL, email and moving your website, quoted separately.' },
];

export const hostingFaqs = [
  { question: 'Do I have to pay for the advice?', answer: 'No. Recommending a suitable hosting plan is free. If you would like us to set it up or move your website, we share a quote first.' },
  { question: 'Can I get a discount on hosting?', answer: 'Possibly. We take part in Hostinger’s referral programme, which can give a discount on the first term of a new plan. Renewals are charged at the provider’s regular price. Ask us and we will tell you what currently applies to you.' },
  { question: 'Does Nexluit earn anything from this?', answer: 'If you buy a Hostinger plan through our referral, we may receive a commission. You do not pay extra for it, and you are free to choose any hosting provider.' },
  { question: 'Who owns the hosting account?', answer: 'You do. The plan is bought in your name, and you keep control of the account, domain and data.' },
  { question: 'Is hosting included with your ready-made software?', answer: 'Yes. Hosting is already part of our software subscription plans, so you do not need to buy it separately for those.' },
];
