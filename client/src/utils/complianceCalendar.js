// Indian Statutory Compliance Calendar — dynamic 12-month schedule for any calendar year.
// Generates accurate due dates for GST, Income Tax & TDS, MCA/ROC, and PF/ESIC filings,
// computes live status relative to the visitor's local date, and maps each filing to our services.

export const COMPLIANCE_FILTERS = [
  { key: 'all', label: 'All Filings' },
  { key: 'gst', label: 'GST Returns' },
  { key: 'income-tax', label: 'Income Tax & TDS' },
  { key: 'mca-payroll', label: 'MCA & PF/ESIC' },
];

export const MONTHS_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const fmtFY = (startYear) => `${startYear}–${String(startYear + 1).slice(-2)}`;

const prevMonthName = (monthIndex) => MONTHS_FULL[(monthIndex + 11) % 12];

const SERVICE_REFS = {
  gstReturn: { slug: 'gst-return-filing', name: 'GST Return Filing', to: '/services/gst-income-tax/gst-return-filing' },
  gstAnnual: { slug: 'gst-annual-return', name: 'GST Annual Return', to: '/services/gst-income-tax/gst-annual-return' },
  taxConsult: { slug: 'tax-consultation', name: 'Tax Consultation', to: '/services/gst-income-tax/tax-consultation' },
  businessItr: { slug: 'business-itr-filing', name: 'Business ITR Filing', to: '/services/gst-income-tax/business-itr-filing' },
  individualItr: { slug: 'individual-itr-filing', name: 'Individual ITR Filing', to: '/services/gst-income-tax/individual-itr-filing' },
  companyItr: { slug: 'company-itr-filing', name: 'Company ITR Filing', to: '/services/gst-income-tax/company-itr-filing' },
  pfEsi: { slug: 'pf-registration', name: 'PF & ESI Compliance', to: '/services/professional-services/pf-registration' },
  companyAnnual: { slug: 'private-limited-company-annual-compliance', name: 'Company Annual Compliance', to: '/services/mca-roc-compliance/private-limited-company-annual-compliance' },
  llpAnnual: { slug: 'llp-annual-compliance', name: 'LLP Annual Compliance', to: '/services/mca-roc-compliance/llp-annual-compliance' },
  dir3Kyc: { slug: 'din-registration-activation', name: 'DIN / DIR-3 KYC', to: '/services/startup-msme-iso/din-registration-activation' },
  complianceConsult: { slug: 'compliance-consultation', name: 'Compliance Consultation', to: '/services/professional-services/compliance-consultation' },
};

/**
 * Returns all statutory compliance items for a given year and month (0-11), sorted by due day.
 */
export function getMonthlyCompliances(year, monthIndex) {
  const prevMonth = prevMonthName(monthIndex);
  // Indian Financial Year: Apr (3) .. Mar (2)
  const fyStart = monthIndex >= 3 ? year : year - 1;
  const currentFY = fmtFY(fyStart);
  const previousFY = fmtFY(fyStart - 1);
  const assessmentYear = fmtFY(fyStart); // AY for previousFY is currentFY

  const items = [];
  const add = (day, category, domain, title, formTag, description, serviceKey) => {
    items.push({
      id: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      year,
      monthIndex,
      day,
      category,
      domain,
      title,
      formTag,
      description,
      service: SERVICE_REFS[serviceKey] || SERVICE_REFS.complianceConsult,
    });
  };

  // --- Recurring Monthly Filings ---
  // April has separate TDS (30 Apr) vs TCS (7 Apr) for March deductions
  if (monthIndex === 3) {
    add(7, 'income-tax', 'Income Tax', 'TCS Deposit (March)', 'Challan ITNS 281', `Monthly tax collected at source for preceding month (${prevMonth})`, 'taxConsult');
    add(30, 'income-tax', 'Income Tax', 'TDS Deposit (March)', 'Challan ITNS 281', `Tax deducted at source for March (FY ${previousFY}) without interest/penalty`, 'taxConsult');
  } else {
    add(7, 'income-tax', 'Income Tax', 'TDS / TCS Deposit', 'Challan ITNS 281', `Monthly tax deducted at source for preceding month (${prevMonth})`, 'taxConsult');
  }

  add(11, 'gst', 'GST', 'GSTR-1 (Monthly)', 'Outward Supplies Return', `Return of sales & outward supplies for ${prevMonth} (Turnover > ₹5 Cr or non-QRMP)`, 'gstReturn');

  // 13th: Quarterly QRMP GSTR-1 in Jan/Apr/Jul/Oct; IFF in other months; GSTR-6 every month
  if ([0, 3, 6, 9].includes(monthIndex)) {
    const qLabel = monthIndex === 0 ? 'Oct–Dec' : monthIndex === 3 ? 'Jan–Mar' : monthIndex === 6 ? 'Apr–Jun' : 'Jul–Sep';
    add(13, 'gst', 'GST', 'GSTR-1 (QRMP Quarterly) & GSTR-6', 'Form GSTR-1 / GSTR-6', `Quarterly outward supplies return (${qLabel}) for QRMP taxpayers & ISD return`, 'gstReturn');
  } else {
    add(13, 'gst', 'GST', 'GSTR-6 & IFF Facility', 'IFF / Form GSTR-6', `Invoice Furnishing Facility (QRMP) & Input Service Distributor return for ${prevMonth}`, 'gstReturn');
  }

  add(15, 'mca-payroll', 'Payroll & Labour', 'PF & ESI Monthly Contribution', 'ECR Electronic Challan', `Provident Fund & Employee State Insurance contribution for ${prevMonth}`, 'pfEsi');

  add(20, 'gst', 'GST', 'GSTR-3B (Monthly Return)', 'Summary Return & Tax Payment', `Summary return of ITC claimed, sales & net tax payment for ${prevMonth}`, 'gstReturn');

  // --- Month-Specific Quarterly & Annual Statutory Deadlines ---
  switch (monthIndex) {
    case 0: // January
      add(15, 'income-tax', 'Income Tax', 'TCS Quarterly Statement (Q3)', 'Form 27EQ', `Quarterly statement of tax collected at source for Oct–Dec (FY ${currentFY})`, 'taxConsult');
      add(22, 'gst', 'GST', 'GSTR-3B (QRMP Quarterly)', 'Form GSTR-3B (QRMP)', 'Quarterly summary return & tax payment for Oct–Dec (Category X states)', 'gstReturn');
      add(31, 'income-tax', 'Income Tax', 'TDS Quarterly Return (Q3)', 'Form 24Q / 26Q / 27Q', `Quarterly TDS statements for salary & non-salary deductions (Oct–Dec, FY ${currentFY})`, 'taxConsult');
      break;

    case 1: // February
      add(25, 'gst', 'GST', 'QRMP Monthly Tax Payment', 'Form PMT-06', `Monthly GST challan payment for ${prevMonth} under the QRMP scheme`, 'gstReturn');
      break;

    case 2: // March
      add(15, 'income-tax', 'Income Tax', 'Advance Tax Installment 4', 'Challan ITNS 280 (100%)', `Fourth and final installment (100%) of estimated advance tax for FY ${currentFY}`, 'businessItr');
      add(25, 'gst', 'GST', 'QRMP Monthly Tax Payment', 'Form PMT-06', `Monthly GST challan payment for ${prevMonth} under the QRMP scheme`, 'gstReturn');
      add(31, 'income-tax', 'Income Tax', 'Updated Return (ITR-U) & Tax Planning', 'Section 139(8A) / 80C', `Deadline for Section 80C/80D tax-saving investments (FY ${currentFY}) & ITR-U window`, 'individualItr');
      break;

    case 3: // April
      add(22, 'gst', 'GST', 'GSTR-3B (QRMP Quarterly)', 'Form GSTR-3B (QRMP)', 'Quarterly summary return & tax payment for Jan–Mar (Category X states)', 'gstReturn');
      add(30, 'mca-payroll', 'MCA / ROC', 'MSME Half-Yearly Return', 'MCA Form MSME-1', 'Return for outstanding payments to Micro & Small Enterprises beyond 45 days (Oct–Mar)', 'companyAnnual');
      break;

    case 4: // May
      add(15, 'income-tax', 'Income Tax', 'TCS Quarterly Statement (Q4)', 'Form 27EQ', `Quarterly statement of tax collected at source for Jan–Mar (FY ${previousFY})`, 'taxConsult');
      add(25, 'gst', 'GST', 'QRMP Monthly Tax Payment', 'Form PMT-06', `Monthly GST challan payment for ${prevMonth} under the QRMP scheme`, 'gstReturn');
      add(30, 'mca-payroll', 'MCA / ROC', 'LLP Annual Return', 'MCA Form 11', `Annual return of Limited Liability Partnership for FY ${previousFY}`, 'llpAnnual');
      add(31, 'income-tax', 'Income Tax', 'TDS Quarterly Return (Q4)', 'Form 24Q / 26Q / 27Q', `Quarterly TDS statements for Jan–Mar (FY ${previousFY}) & SFT Form 61A`, 'taxConsult');
      break;

    case 5: // June
      add(15, 'income-tax', 'Income Tax', 'Advance Tax Installment 1', 'Challan ITNS 280 (15%)', `First installment (15%) of estimated advance tax for FY ${currentFY}`, 'businessItr');
      add(15, 'income-tax', 'Income Tax', 'Form 16 / 16A Issuance', 'TDS Certificates', `Last date for employers & deductors to issue TDS certificates for FY ${previousFY}`, 'taxConsult');
      add(25, 'gst', 'GST', 'QRMP Monthly Tax Payment', 'Form PMT-06', `Monthly GST challan payment for ${prevMonth} under the QRMP scheme`, 'gstReturn');
      add(30, 'mca-payroll', 'MCA / ROC', 'Return of Deposits (MCA)', 'MCA Form DPT-3', `Annual return of deposits / particulars not considered as deposits for FY ${previousFY}`, 'companyAnnual');
      break;

    case 6: // July
      add(15, 'income-tax', 'Income Tax', 'TCS Quarterly Statement (Q1)', 'Form 27EQ', `Quarterly statement of tax collected at source for Apr–Jun (FY ${currentFY})`, 'taxConsult');
      add(22, 'gst', 'GST', 'GSTR-3B (QRMP Quarterly)', 'Form GSTR-3B (QRMP)', 'Quarterly summary return & tax payment for Apr–Jun (Category X states)', 'gstReturn');
      add(31, 'income-tax', 'Income Tax', 'TDS Quarterly Return (Q1)', 'Form 24Q / 26Q / 27Q', `Quarterly TDS statements for Apr–Jun (FY ${currentFY})`, 'taxConsult');
      add(31, 'income-tax', 'Income Tax', 'Annual ITR Filing (Non-Audit)', 'ITR-1 / 2 / 3 / 4', `Income Tax Return due date for individuals, HUFs & non-audit businesses (AY ${assessmentYear})`, 'individualItr');
      break;

    case 7: // August
      add(25, 'gst', 'GST', 'QRMP Monthly Tax Payment', 'Form PMT-06', `Monthly GST challan payment for ${prevMonth} under the QRMP scheme`, 'gstReturn');
      break;

    case 8: // September
      add(15, 'income-tax', 'Income Tax', 'Advance Tax Installment 2', 'Challan ITNS 280 (45%)', `Second installment (cumulative 45%) of estimated advance tax for FY ${currentFY}`, 'businessItr');
      add(25, 'gst', 'GST', 'QRMP Monthly Tax Payment', 'Form PMT-06', `Monthly GST challan payment for ${prevMonth} under the QRMP scheme`, 'gstReturn');
      add(30, 'income-tax', 'Income Tax', 'Tax Audit Report Filing', 'Form 3CA / 3CB – 3CD', `Statutory Tax Audit report under Section 44AB for FY ${previousFY} (AY ${assessmentYear})`, 'companyItr');
      add(30, 'mca-payroll', 'MCA / ROC', 'Director KYC (DIR-3 KYC)', 'Form DIR-3 KYC / Web', 'Mandatory annual KYC verification for all active DIN holders', 'dir3Kyc');
      break;

    case 9: // October
      add(15, 'income-tax', 'Income Tax', 'TCS Quarterly Statement (Q2)', 'Form 27EQ', `Quarterly statement of tax collected at source for Jul–Sep (FY ${currentFY})`, 'taxConsult');
      add(29, 'mca-payroll', 'MCA / ROC', 'Company Financial Statements', 'MCA Form AOC-4', `Filing of audited financial statements & Board Report with ROC for FY ${previousFY}`, 'companyAnnual');
      add(30, 'mca-payroll', 'MCA / ROC', 'LLP Statement of Account', 'MCA Form 8', `Annual Statement of Account & Solvency for LLPs for FY ${previousFY}`, 'llpAnnual');
      add(31, 'income-tax', 'Income Tax', 'TDS Quarterly Return (Q2) & Audit ITR', 'Form 24Q / 26Q & ITR-6', `Q2 TDS statements (Jul–Sep) and ITR for companies/tax-audit assessees (AY ${assessmentYear})`, 'companyItr');
      break;

    case 10: // November
      add(25, 'gst', 'GST', 'QRMP Monthly Tax Payment', 'Form PMT-06', `Monthly GST challan payment for ${prevMonth} under the QRMP scheme`, 'gstReturn');
      add(29, 'mca-payroll', 'MCA / ROC', 'Company Annual Return', 'MCA Form MGT-7 / 7A', `Annual return of companies with ROC for FY ${previousFY} (within 60 days of AGM)`, 'companyAnnual');
      add(30, 'income-tax', 'Income Tax', 'Transfer Pricing ITR & Form 3CEB', 'Form 3CEB / ITR-6', `ITR and accountant report for businesses with international/specified domestic transactions`, 'companyItr');
      break;

    case 11: // December
      add(15, 'income-tax', 'Income Tax', 'Advance Tax Installment 3', 'Challan ITNS 280 (75%)', `Third installment (75%) of estimated advance tax for FY ${currentFY}`, 'businessItr');
      add(31, 'gst', 'GST', 'GSTR-9 & 9C Annual GST Return', 'Form GSTR-9 / GSTR-9C', `Statutory Annual Return & Reconciliation Statement for FY ${previousFY}`, 'gstAnnual');
      add(31, 'income-tax', 'Income Tax', 'Belated & Revised ITR Filing', 'Section 139(4) / 139(5)', `Last date to file belated or revised Income Tax Return for FY ${previousFY} (AY ${assessmentYear})`, 'individualItr');
      break;

    default:
      break;
  }

  return items.sort((a, b) => a.day - b.day);
}

/**
 * Returns a full 12-month summary for a calendar year.
 */
export function getAnnualComplianceSummary(year) {
  return MONTHS_FULL.map((name, monthIndex) => {
    const items = getMonthlyCompliances(year, monthIndex);
    return {
      monthIndex,
      name,
      shortName: MONTHS_SHORT[monthIndex],
      year,
      total: items.length,
      counts: {
        gst: items.filter((i) => i.category === 'gst').length,
        'income-tax': items.filter((i) => i.category === 'income-tax').length,
        'mca-payroll': items.filter((i) => i.category === 'mca-payroll').length,
      },
      highlights: items.slice(0, 3),
    };
  });
}

/**
 * Computes timezone-safe calendar day difference & display status against `today`.
 */
export function getComplianceStatus(item, today = new Date()) {
  const dueUtc = Date.UTC(item.year, item.monthIndex, item.day);
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const diffDays = Math.round((dueUtc - todayUtc) / 86400000);

  if (diffDays < 0) {
    return { tone: 'past', label: 'Due Passed', diffDays };
  }
  if (diffDays === 0) {
    return { tone: 'today', label: 'Due Today', diffDays: 0 };
  }
  if (diffDays <= 3) {
    return { tone: 'soon', label: `Due Soon (In ${diffDays}d)`, diffDays };
  }
  return { tone: 'upcoming', label: `Upcoming (In ${diffDays}d)`, diffDays };
}

export function formatTodayPill(date = new Date()) {
  const day = String(date.getDate()).padStart(2, '0');
  const mon = MONTHS_SHORT[date.getMonth()];
  return `Today: ${day} ${mon}`;
}
