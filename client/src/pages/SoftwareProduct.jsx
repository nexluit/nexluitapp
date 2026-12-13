import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CircleCheck, ExternalLink, Info, Check, MonitorPlay, Layers, Shield, Plug } from 'lucide-react';
import Seo from '../components/shared/Seo.jsx';
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import SectionHead from '../components/shared/SectionHead.jsx';
import FAQSection from '../components/shared/FAQSection.jsx';
import ConsultationForm from '../components/forms/ConsultationForm.jsx';
import MobileStickyCTA from '../components/layout/MobileStickyCTA.jsx';
import { BillingToggle, PlanGrid, PaymentNote, IncludedGrid, SubscriptionSteps, EnterpriseBand } from '../components/software/SoftwareUI.jsx';
import { PageLoader, ErrorState } from '../components/ui/States.jsx';
import NotFound from './NotFound.jsx';
import useFetch from '../hooks/useFetch.js';
import { getSoftware } from '../api/index.js';
import { useBillingConfig, subscribeUrl, CYCLES } from '../utils/software.js';
import { softwareProducts } from '../utils/siteContent.js';
import { useConsultation } from '../components/forms/ConsultationProvider.jsx';
import { breadcrumbSchema, faqSchema, SITE_URL } from '../utils/schema.js';
import Icon from '../utils/icons.jsx';

export default function SoftwareProduct() {
  const { slug } = useParams();
  const fallback = softwareProducts.find((p) => p.slug === slug);
  const { data: apiProduct, loading, error, reload } = useFetch(() => getSoftware(slug), [slug], { cacheKey: `software-${slug}` });
  const { gstPercent } = useBillingConfig();
  const { openConsultation } = useConsultation();
  const [cycle, setCycle] = useState('monthly');

  if (loading && !fallback) return <PageLoader />;
  if (error?.status === 404) return <NotFound />;
  if (error && !fallback) return <div className="container section"><ErrorState message={error.message} onRetry={reload} /></div>;

  const product = apiProduct || fallback;
  const plans = product.plans || [];
  const featured = plans.find((p) => p.highlighted) || plans[0];

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    description: product.shortDescription,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: `${SITE_URL}/software/${product.slug}`,
  };

  const serviceRef = { slug: product.slug, name: `${product.name} – Demo / Quote` };

  return (
    <>
      <Seo
        title={product.seo?.title || `${product.name} | Nexluit Services`}
        description={product.seo?.description || product.shortDescription}
        path={`/software/${product.slug}`}
        schema={[
          breadcrumbSchema([{ label: 'Home', to: '/' }, { label: 'Products', to: '/software' }, { label: product.name, to: `/software/${product.slug}` }]),
          productSchema,
          product.faqs?.length ? faqSchema(product.faqs) : null,
        ]}
      />

      {/* ---------- Dark Product Hero ---------- */}
      <section className="sw-hero" aria-labelledby="product-title">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/software' }, { label: product.name }]} />
          <div className="sw-hero__grid">
            <div>
              <div className="hero__pill">Ready-Made B2B Platform</div>
              <h1 id="product-title">{product.name}</h1>
              <p className="lead">{product.tagline || product.shortDescription}</p>
              {product.highlights?.length > 0 && (
                <ul className="sw-hero__highlights">
                  {product.highlights.map((h) => (
                    <li key={h}><Check size={16} aria-hidden="true" /><span>{h}</span></li>
                  ))}
                </ul>
              )}
              <div className="hero__ctas">
                {product.demoUrl ? (
                  <a href={product.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn--glow btn--lg">
                    Live Demo <ExternalLink size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <button type="button" className="btn btn--glow btn--lg" onClick={() => openConsultation({ name: `${product.name} – Live Demo` })}>
                    Request a Live Demo
                  </button>
                )}
                <a href="#get-started" className="btn btn--white btn--lg">Get a Custom Quote</a>
                {plans.length > 0 && (
                  <a href="#pricing" className="btn btn--outline-white btn--lg">View Plans</a>
                )}
              </div>
            </div>

            <aside className="sw-hero__frame" aria-label="Platform highlights">
              <div className="sw-hero__frame-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Icon name={product.icon} size={16} /> Platform Snapshot
                </span>
                <span>{product.deliveryDays || 'Guided Setup'}</span>
              </div>
              <ul className="sw-hero__frame-list">
                {(product.modules?.slice(0, 4) || product.highlights?.map((h) => ({ title: h, description: 'Included in platform workflow' })) || []).map((m) => (
                  <li key={m.title}>
                    <Check size={16} style={{ color: '#60a5fa', flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                    <div>
                      <strong>{m.title}</strong>
                      {m.description && <span>{m.description}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* ---------- Problem & Solution + Ideal For ---------- */}
      {(product.problemStatement || product.solutionSummary || product.overview) && (
        <section className="section" aria-labelledby="ps-title">
          <div className="container">
            <SectionHead
              id="ps-title"
              eyebrow="Why Businesses Adopt It"
              title={`Built to replace manual workflows with ${product.name}`}
              lead={product.overview}
            />
            {(product.problemStatement || product.solutionSummary) && (
              <div className="sw-ps">
                {product.problemStatement && (
                  <div className="sw-ps__card">
                    <span className="sw-ps__label">Operational Challenge</span>
                    <h3>Where spreadsheets &amp; ad-hoc tools break down</h3>
                    <p>{product.problemStatement}</p>
                  </div>
                )}
                {product.solutionSummary && (
                  <div className="sw-ps__card sw-ps__card--solution">
                    <span className="sw-ps__label">Nexluit Solution</span>
                    <h3>Centralized, automated &amp; white-labelled</h3>
                    <p>{product.solutionSummary}</p>
                  </div>
                )}
              </div>
            )}
            {product.idealFor?.length > 0 && (
              <div style={{ marginTop: 28 }}>
                <div className="sw-ideal">
                  <span>Ideal For</span>
                  <ul>{product.idealFor.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- Product Screenshots / Live Walkthrough ---------- */}
      <section className="section section--alt" aria-labelledby="screens-title">
        <div className="container">
          <SectionHead
            id="screens-title"
            eyebrow="Interface & Walkthrough"
            title="Product screens & live demo access"
            lead="Inspect the actual workflows, admin controls and user panels before committing."
          />
          {product.screenshots?.length > 0 ? (
            <div className="sw-screens-grid">
              {product.screenshots.map((s) => (
                <figure key={s.url} className="sw-screen">
                  <img src={s.url} alt={s.title || product.name} loading="lazy" />
                  {(s.title || s.caption) && (
                    <figcaption>
                      {s.title && <strong style={{ display: 'block', color: 'var(--navy)' }}>{s.title}</strong>}
                      {s.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <div className="sw-screens-empty">
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <span className="icon-tile"><MonitorPlay size={22} aria-hidden="true" /></span>
                <div>
                  <h3>Live guided walkthrough available on request</h3>
                  <p>
                    We walk you through the live Admin, Staff and Customer panels for {product.name} on a screen-share session so you can verify every module against your requirements.
                  </p>
                </div>
              </div>
              <button type="button" className="btn btn--primary btn--lg" onClick={() => openConsultation({ name: `${product.name} – Live Walkthrough` })}>
                Book Guided Demo
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ---------- Core Modules ---------- */}
      {product.modules?.length > 0 && (
        <section className="section" aria-labelledby="modules-title">
          <div className="container">
            <SectionHead
              id="modules-title"
              eyebrow="Platform Modules"
              title="Core modules included"
              lead="Every module works together in one unified database with clean reporting."
            />
            <div className="sw-modules">
              {product.modules.map((m) => (
                <article key={m.title} className="sw-module">
                  <span className="icon-tile icon-tile--sm" style={{ marginBottom: 12 }}><Layers size={18} aria-hidden="true" /></span>
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- User Roles ---------- */}
      {product.userRoles?.length > 0 && (
        <section className="section section--alt" aria-labelledby="roles-title">
          <div className="container">
            <SectionHead
              id="roles-title"
              eyebrow="Role-Based Access"
              title="Dedicated panels for every user role"
              lead="Structured permissions keep operational teams, partners and end-users focused on their own workflows."
            />
            <div className="sw-roles">
              {product.userRoles.map((r) => (
                <article key={r.role} className="sw-role">
                  <span className="icon-tile icon-tile--sm"><Shield size={18} aria-hidden="true" /></span>
                  <h3>{r.role}</h3>
                  {r.summary && <p>{r.summary}</p>}
                  {r.permissions?.length > 0 && (
                    <ul>
                      {r.permissions.map((perm) => (
                        <li key={perm}><Check size={15} aria-hidden="true" /><span>{perm}</span></li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Integrations & Tech Stack ---------- */}
      {(product.integrations?.length > 0 || product.techStack?.length > 0) && (
        <section className="section" aria-labelledby="int-title">
          <div className="container">
            <SectionHead
              id="int-title"
              eyebrow="Integrations & Architecture"
              title="Responsive web access, security & third-party integrations"
              lead="Built to work cleanly across desktop, tablet and mobile browsers with essential payment and messaging hooks."
            />
            <div className="grid grid-2">
              {product.integrations?.length > 0 && (
                <div className="card">
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                    <span className="icon-tile icon-tile--sm"><Plug size={18} aria-hidden="true" /></span> Supported Integrations
                  </h3>
                  <ul className="sw-pill-list">
                    {product.integrations.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
              )}
              {product.techStack?.length > 0 && (
                <div className="card">
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                    <span className="icon-tile icon-tile--sm"><Icon name={product.icon} size={18} /></span> Cloud &amp; Responsive Standards
                  </h3>
                  <ul className="sw-pill-list">
                    {product.techStack.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Plans, Comparison & Custom Quote ---------- */}
      {plans.length > 0 && (
        <section className="section section--alt" id="pricing" aria-labelledby="sw-pricing-title">
          <div className="container">
            <div className="sw-pricing-head sw-pricing-head--page">
              <div>
                <div className="eyebrow">Deployment &amp; Plans</div>
                <h2 id="sw-pricing-title">Subscription plans or custom quotation</h2>
                <p className="muted" style={{ margin: 0 }}>Billed {CYCLES[cycle].label.toLowerCase()} with one-time setup, or request a custom enterprise quote below.</p>
              </div>
              <BillingToggle cycle={cycle} onChange={setCycle} plans={plans} id="sw-page-billing" />
            </div>
            <PlanGrid product={product} cycle={cycle} gstPercent={gstPercent} />
            <PaymentNote deliveryDays={product.deliveryDays} />

            {product.comparison?.length > 0 && (
              <div className="sw-compare" id="compare">
                <h3>Compare plans</h3>
                <div className="sw-compare__wrap" tabIndex={0} role="region" aria-label="Plan comparison table">
                  <table>
                    <thead>
                      <tr><th scope="col">Feature</th>{plans.map((p) => <th scope="col" key={p.key} className={p.highlighted ? 'is-featured' : ''}>{p.name}</th>)}</tr>
                    </thead>
                    <tbody>
                      {product.comparison.map((r) => (
                        <tr key={r.feature}>
                          <th scope="row">{r.feature}</th>
                          {plans.map((p, i) => {
                            const v = r.values?.[['basic', 'advanced', 'pro'].indexOf(p.key)] ?? r.values?.[i] ?? '';
                            return (
                              <td key={p.key} className={p.highlighted ? 'is-featured' : ''}>
                                {v === '✓' ? <><CircleCheck size={18} className="yes" aria-hidden="true" /><span className="visually-hidden">Included</span></>
                                  : v === '—' || v === '' ? <><span aria-hidden="true" className="no">—</span><span className="visually-hidden">Not included</span></> : v}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {product.complianceNote && (
              <p className="notice sw-compliance"><Info size={16} aria-hidden="true" /> {product.complianceNote}</p>
            )}
          </div>
        </section>
      )}

      {/* ---------- Implementation & Support ---------- */}
      <section className="section" aria-labelledby="sw-steps-title">
        <div className="container">
          <SectionHead id="sw-steps-title" eyebrow="Implementation & Support" title="From demo to launch and ongoing support" center />
          <SubscriptionSteps />
          <IncludedGrid />
          {product.supportOptions?.length > 0 && (
            <div className="grid grid-3" style={{ marginTop: 28 }}>
              {product.supportOptions.map((opt) => (
                <div key={opt.title} className="card">
                  <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>{opt.title}</h3>
                  <p className="small muted" style={{ margin: 0 }}>{opt.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Enterprise / Quote / FAQs ---------- */}
      <section className="section section--alt" aria-label="Questions and custom quotation">
        <div className="container">
          <EnterpriseBand product={product} />
          {product.faqs?.length > 0 && (
            <div className="sw-faq"><FAQSection faqs={product.faqs} title={`${product.name}: frequently asked questions`} id="sw-product-faq" /></div>
          )}
        </div>
      </section>

      <section className="section" id="get-started" aria-labelledby="sw-quote-title" style={{ scrollMarginTop: 96 }}>
        <div className="container">
          <div className="consult">
            <div>
              <div className="eyebrow" style={{ color: '#93c5fd' }}>Request a Demo or Quote</div>
              <h2 id="sw-quote-title">Plan your {product.name} rollout</h2>
              <p className="lead">
                Tell us your user volume, custom workflow needs or preferred timeline. We will schedule a live demo and send a written quotation.
              </p>
              {featured && (
                <Link to={subscribeUrl(product.slug, featured.key, cycle)} className="btn btn--outline-white">
                  Or subscribe directly to {featured.name}
                </Link>
              )}
            </div>
            <div className="card" data-hide-sticky>
              <ConsultationForm service={serviceRef} initialDivision="technology" compact />
            </div>
          </div>
        </div>
      </section>

      <MobileStickyCTA service={serviceRef} />
    </>
  );
}
