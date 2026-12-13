import Seo from '../components/shared/Seo.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import ComplianceCalendar from '../components/shared/ComplianceCalendar.jsx';
import CTABanner from '../components/shared/CTABanner.jsx';
import { PAGES } from '../utils/siteContent.js';
import { breadcrumbSchema } from '../utils/schema.js';

export default function ComplianceCalendarPage() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Statutory Compliance Calendar' }];

  return (
    <>
      <Seo {...PAGES.calendar} schema={[breadcrumbSchema(crumbs)]} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <h1>Statutory Compliance Calendar</h1>
          <p className="lead">
            Stay ahead of GST returns, TDS/TCS deposits, Advance Tax, ITR, MCA ROC filings, and PF/ESI due dates across all 12 months.
          </p>
        </div>
      </section>

      <section className="section section--alt" style={{ paddingTop: 40 }}>
        <div className="container">
          <ComplianceCalendar />
          <div style={{ marginTop: 48 }}>
            <CTABanner
              title="Want Nexluit Services to manage your monthly filings?"
              text="Avoid late fees and interest. Share your business type and our CA/CS team will handle GST, TDS, ROC and payroll compliance end-to-end."
              service={{ slug: 'compliance-consultation', name: 'Statutory Compliance & Filing Support' }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
