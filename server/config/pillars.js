// The customer-intent navigation groups. Services are assigned to one pillar each.
const pillars = [
  { key: 'technology', name: 'Software', icon: 'MonitorSmartphone', description: 'AI-powered custom software, ready-made platforms, websites and mobile apps.' },
  { key: 'registration', name: 'Registration', icon: 'Building2', description: 'Start your company, firm, NGO or startup the right way.' },
  { key: 'tax-compliance', name: 'Tax & Compliance', icon: 'Receipt', description: 'GST, income tax, MCA/ROC filings and payroll registrations.' },
  { key: 'licences-iso', name: 'Licences & ISO', icon: 'BadgeCheck', description: 'FSSAI, import/export and ISO certifications.' },
];

export const pillarKeys = pillars.map((p) => p.key);
export const lifecycleStages = ['idea', 'register', 'comply', 'build', 'grow'];
export default pillars;
