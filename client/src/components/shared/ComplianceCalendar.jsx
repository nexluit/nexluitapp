import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, ChevronLeft, ChevronRight, ExternalLink, MessageCircle } from 'lucide-react';
import {
  COMPLIANCE_FILTERS,
  MONTHS_FULL,
  MONTHS_SHORT,
  formatTodayPill,
  getAnnualComplianceSummary,
  getComplianceStatus,
  getMonthlyCompliances,
} from '../../utils/complianceCalendar.js';
import { useConsultation } from '../forms/ConsultationProvider.jsx';

const MIN_YEAR = 2024;
const MAX_YEAR = 2030;

export default function ComplianceCalendar() {
  const today = useMemo(() => new Date(), []);
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  const [year, setYear] = useState(currentYear);
  const [monthIndex, setMonthIndex] = useState(currentMonth);
  const [filter, setFilter] = useState('all');
  const [viewAllMonths, setViewAllMonths] = useState(false);

  const { openConsultation } = useConsultation();

  const allMonthlyItems = useMemo(() => getMonthlyCompliances(year, monthIndex), [year, monthIndex]);
  const visibleItems = useMemo(
    () => (filter === 'all' ? allMonthlyItems : allMonthlyItems.filter((item) => item.category === filter)),
    [allMonthlyItems, filter]
  );

  const annualSummary = useMemo(() => getAnnualComplianceSummary(year), [year]);
  const todayLabel = useMemo(() => formatTodayPill(today), [today]);

  const isCurrentMonth = year === currentYear && monthIndex === currentMonth;
  const atMinBound = year <= MIN_YEAR && monthIndex === 0;
  const atMaxBound = year >= MAX_YEAR && monthIndex === 11;

  const stepMonth = (delta) => {
    if (viewAllMonths) {
      setYear((y) => Math.min(MAX_YEAR, Math.max(MIN_YEAR, y + delta)));
      return;
    }
    let nextMonth = monthIndex + delta;
    let nextYear = year;
    if (nextMonth < 0) {
      if (year <= MIN_YEAR) return;
      nextMonth = 11;
      nextYear -= 1;
    } else if (nextMonth > 11) {
      if (year >= MAX_YEAR) return;
      nextMonth = 0;
      nextYear += 1;
    }
    setYear(nextYear);
    setMonthIndex(nextMonth);
  };

  const resetToToday = () => {
    setYear(currentYear);
    setMonthIndex(currentMonth);
    setViewAllMonths(false);
  };

  const selectMonth = (mIdx) => {
    setMonthIndex(mIdx);
    setViewAllMonths(false);
  };

  const monthHeading = viewAllMonths
    ? `${year} Annual Compliance Calendar`
    : `${MONTHS_FULL[monthIndex]} ${year} Due Dates`;

  const navLabel = viewAllMonths ? `Year ${year}` : `${MONTHS_SHORT[monthIndex]} ${year}`;

  return (
    <div className="cc-card">
      {/* Header */}
      <div className="cc-head">
        <div className="cc-head__left">
          <div className="cc-icon" aria-hidden="true">
            <CalendarDays size={22} strokeWidth={1.9} />
          </div>
          <div>
            <div className="cc-eyebrow-row">
              <span className="cc-eyebrow">Statutory Compliance Calendar</span>
              <span className="cc-today-pill">
                <i aria-hidden="true" />
                {todayLabel}
              </span>
            </div>
            <h2 className="cc-title" id="compliance-calendar-title">{monthHeading}</h2>
          </div>
        </div>

        <div className="cc-head__actions">
          {!isCurrentMonth && !viewAllMonths && (
            <button type="button" className="cc-reset-btn" onClick={resetToToday}>
              Current Month
            </button>
          )}
          <div className="cc-month-nav" role="group" aria-label={viewAllMonths ? 'Switch year' : 'Switch month'}>
            <button
              type="button"
              className="cc-month-nav__btn"
              onClick={() => stepMonth(-1)}
              disabled={viewAllMonths ? year <= MIN_YEAR : atMinBound}
              aria-label={viewAllMonths ? 'Previous year' : 'Previous month'}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <span className="cc-month-nav__label" aria-live="polite">{navLabel}</span>
            <button
              type="button"
              className="cc-month-nav__btn"
              onClick={() => stepMonth(1)}
              disabled={viewAllMonths ? year >= MAX_YEAR : atMaxBound}
              aria-label={viewAllMonths ? 'Next year' : 'Next month'}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="cc-all-btn"
            onClick={() => setViewAllMonths((v) => !v)}
            aria-expanded={viewAllMonths}
          >
            {viewAllMonths ? (
              <>
                <ArrowLeft size={16} aria-hidden="true" />
                Back to {MONTHS_SHORT[monthIndex]} {year}
              </>
            ) : (
              <>
                View All 12 Months
                <ArrowRight size={16} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>

      {viewAllMonths ? (
        /* 12-Month Overview Grid */
        <div className="cc-annual">
          <div className="cc-annual__grid">
            {annualSummary.map((m) => {
              const active = m.year === currentYear && m.monthIndex === currentMonth;
              const selected = m.monthIndex === monthIndex;
              return (
                <button
                  key={m.name}
                  type="button"
                  className={`cc-month-tile ${active ? 'cc-month-tile--current' : ''} ${selected ? 'cc-month-tile--selected' : ''}`}
                  onClick={() => selectMonth(m.monthIndex)}
                >
                  <div className="cc-month-tile__top">
                    <strong>{m.name}</strong>
                    <span className="cc-month-tile__count">{m.total} filings</span>
                  </div>
                  <div className="cc-month-tile__badges">
                    <span>GST: {m.counts.gst}</span>
                    <span>Tax/TDS: {m.counts['income-tax']}</span>
                    <span>MCA/PF: {m.counts['mca-payroll']}</span>
                  </div>
                  <ul className="cc-month-tile__list">
                    {m.highlights.map((h) => (
                      <li key={h.id}>
                        <span>{String(h.day).padStart(2, '0')} {m.shortName}</span>
                        <span>{h.title}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="cc-month-tile__cta">
                    View {m.shortName} deadlines <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Monthly Due Dates Table */
        <>
          <div className="cc-toolbar">
            <div className="cc-filters" role="group" aria-label="Filter compliance filings">
              {COMPLIANCE_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`cc-filter ${filter === f.key ? 'cc-filter--active' : ''}`}
                  aria-pressed={filter === f.key}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="cc-count" aria-live="polite">
              Showing {visibleItems.length} statutory {visibleItems.length === 1 ? 'deadline' : 'deadlines'}
            </div>
          </div>

          <div className="cc-table-head" aria-hidden="true">
            <span>Due Date</span>
            <span>Compliance Return &amp; Description</span>
            <span>Filing Status</span>
          </div>

          <div className="cc-rows" role="list" aria-label={`${MONTHS_FULL[monthIndex]} ${year} compliance deadlines`}>
            {visibleItems.map((item) => {
              const status = getComplianceStatus(item, today);
              const dayStr = String(item.day).padStart(2, '0');
              const monthShort = MONTHS_SHORT[item.monthIndex];
              const fullDateStr = `${dayStr} ${monthShort} ${item.year}`;

              return (
                <div className="cc-row" role="listitem" key={item.id}>
                  <div className="cc-row__date">
                    <div className={`cc-date-box cc-date-box--${status.tone}`} aria-hidden="true">
                      <strong>{dayStr}</strong>
                      <span>{monthShort.toUpperCase()}</span>
                    </div>
                    <div className="cc-date-meta">
                      <strong>{fullDateStr}</strong>
                      <span>{item.domain}</span>
                    </div>
                  </div>

                  <div className="cc-row__body">
                    <div className="cc-row__title-line">
                      <Link to={item.service.to} className="cc-row__title">
                        {item.title}
                        <ExternalLink size={13} className="cc-row__ext" aria-hidden="true" />
                      </Link>
                      <span className="cc-form-pill">{item.formTag}</span>
                    </div>
                    <p className="cc-row__desc">{item.description}</p>
                  </div>

                  <div className="cc-row__status">
                    <span className={`cc-status cc-status--${status.tone}`}>
                      <i aria-hidden="true" />
                      {status.label}
                    </span>
                    <button
                      type="button"
                      className="cc-row__help"
                      onClick={() => openConsultation({ slug: item.service.slug, name: `${item.title} (${fullDateStr})` })}
                    >
                      Get filing help
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Footer Strip */}
      <div className="cc-foot">
        <p className="cc-foot__note">
          Due dates reflect standard Indian statutory schedules and may vary with official government extensions.
        </p>
        <div className="cc-foot__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => openConsultation({ slug: 'compliance-consultation', name: 'Statutory Compliance & Filing Support' })}
          >
            <MessageCircle size={14} aria-hidden="true" /> File with Nexluit Services
          </button>
        </div>
      </div>
    </div>
  );
}
