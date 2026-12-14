import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useForm, { isEmail, isPhone } from '../../hooks/useForm.js';
import { submitConsultation } from '../../api/index.js';
import { Input, Textarea, Select, Honeypot } from '../ui/Field.jsx';
import { Spinner } from '../ui/States.jsx';
import FormSuccess from './FormSuccess.jsx';

const validate = (v) => ({
  name: v.name.trim().length < 2 ? 'Please enter your name' : '',
  phone: !isPhone(v.phone) ? 'Please enter a valid phone number' : '',
  email: v.email && !isEmail(v.email) ? 'Please enter a valid email address' : '',
});

const SOFTWARE_TYPES = [
  { value: 'Custom ERP / CRM / Billing', label: 'Custom ERP, CRM or Billing' },
  { value: 'Ready-Made Platform Demo / Quote', label: 'Ready-Made Platform (MLM / Solar / E-com / LMS)' },
  { value: 'Web Application or Portal', label: 'Web Application or Portal' },
  { value: 'Android / iOS Mobile App', label: 'Android / iOS Mobile App' },
  { value: 'AI Automation / Chatbot', label: 'AI Automation / Chatbot' },
  { value: 'API Integration / Redesign / AMC', label: 'API Integration, UI/UX or Maintenance' },
];

const COMPLIANCE_TYPES = [
  { value: 'Company / LLP / OPC / NGO Registration', label: 'Company, LLP, OPC or NGO Registration' },
  { value: 'GST Registration & Return Filing', label: 'GST Registration & Returns' },
  { value: 'Income Tax & TDS Filing', label: 'Income Tax & TDS Filing' },
  { value: 'MCA / ROC Annual Compliance', label: 'MCA / ROC Annual Compliance' },
  { value: 'MSME / Startup India / FSSAI / ISO', label: 'MSME, Startup India, FSSAI or ISO' },
];

const TIMELINES = [
  { value: 'Immediate (this month)', label: 'Immediate (this month)' },
  { value: 'Within 1-3 months', label: 'Within 1–3 months' },
  { value: 'Planning / Exploring scope', label: 'Planning / Exploring scope' },
];

// labels: optional { message, placeholder, submit } to fit the form to a page
// service: optional { slug, name }, initialDivision: 'technology' | 'compliance'
export default function ConsultationForm({ service, onDone, compact = false, initialDivision = 'technology', showDivisionTabs = false, labels = {} }) {
  const location = useLocation();
  const [division, setDivision] = useState(initialDivision);
  const [showMore, setShowMore] = useState(false);

  const form = useForm(
    {
      name: '', phone: '', email: '', company: '', projectType: '', platformTarget: '', timeline: '',
      preferredContact: 'phone', message: '', website: '',
    },
    validate
  );
  const { bind, errors, handleSubmit, submitting, success, formError, reset, setField } = form;

  if (success) return <FormSuccess message={success.message} onReset={onDone ? undefined : reset} />;

  const activeDivision = showDivisionTabs ? division : initialDivision;
  const isTech = activeDivision === 'technology';

  return (
    <form
      className={`form ${compact ? 'form--panel' : ''}`}
      noValidate
      onSubmit={handleSubmit((v) =>
        submitConsultation({
          ...v,
          division: activeDivision,
          service: service?.slug,
          serviceName: service?.name || v.projectType || undefined,
          sourcePage: location.pathname,
        })
      )}
    >
      {showDivisionTabs && (
        <div className="consult-tabs" role="group" aria-label="Select enquiry department">
          <button type="button" aria-pressed={isTech} onClick={() => { setDivision('technology'); setField('projectType', ''); }}>
            Software &amp; AI Enquiry
          </button>
          <button type="button" className="is-comp" aria-pressed={!isTech} onClick={() => { setDivision('compliance'); setField('projectType', ''); }}>
            Registration &amp; Compliance
          </button>
        </div>
      )}

      {formError && <div className="form-alert form-alert--error" role="alert">{formError}</div>}
      {service?.name && <div className="badge" style={{ justifySelf: 'start' }}>Topic: {service.name}</div>}

      <div className="form-row">
        <Input label="Full name" required autoComplete="name" error={errors.name} {...bind('name')} />
        <Input label="Phone / WhatsApp" required type="tel" autoComplete="tel" inputMode="tel" error={errors.phone} {...bind('phone')} />
      </div>

      <div className="form-row">
        <Input label="Work email" type="email" autoComplete="email" error={errors.email} {...bind('email')} />
        <Input label="Company / Business name" autoComplete="organization" placeholder="Optional" {...bind('company')} />
      </div>

      {!service?.name && (
        <Select
          label={isTech ? 'What kind of software do you need?' : 'Which business service do you need?'}
          placeholder={isTech ? 'Select software requirement (optional)' : 'Select registration or filing (optional)'}
          options={isTech ? SOFTWARE_TYPES : COMPLIANCE_TYPES}
          {...bind('projectType')}
        />
      )}

      {!showMore ? (
        <button type="button" className="btn btn--ghost btn--sm" style={{ justifySelf: 'start', paddingLeft: 0 }} onClick={() => setShowMore(true)}>
          + Add {isTech ? 'platform, timeline & contact preference' : 'timeline & preferred contact method'} (optional)
        </button>
      ) : (
        <div className="form-row">
          {isTech ? (
            <Select
              label="Target platform"
              placeholder="Web / Mobile / Both"
              options={[
                { value: 'Web Application', label: 'Web Application' },
                { value: 'Android & iOS App', label: 'Android & iOS Mobile App' },
                { value: 'Web + Mobile Apps', label: 'Web + Mobile Apps' },
                { value: 'Existing System Integration', label: 'Existing System Integration' },
              ]}
              {...bind('platformTarget')}
            />
          ) : (
            <Select label="Timeline" placeholder="Select urgency" options={TIMELINES} {...bind('timeline')} />
          )}
          <Select
            label="Preferred contact"
            options={[{ value: 'phone', label: 'Phone call' }, { value: 'whatsapp', label: 'WhatsApp' }, { value: 'email', label: 'Email' }]}
            {...bind('preferredContact')}
          />
        </div>
      )}

      <Textarea
        label={labels.message || (isTech ? 'Project summary or demo request' : 'Brief requirement')}
        rows={compact ? 2 : 4}
        placeholder={labels.placeholder || (isTech ? 'e.g. Need a custom CRM with GST billing, or a demo of Solar Vendor Software.' : 'e.g. Registering a Private Limited company and GST in Assam.')}
        error={errors.message}
        {...bind('message')}
      />
      <Honeypot {...bind('website')} />
      <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={submitting}>
        {submitting ? <><Spinner /> Sending…</> : labels.submit || (isTech ? 'Request Demo / Scope Quote' : 'Request Compliance Callback')}
      </button>
      <p className="field-hint" style={{ margin: 0 }}>
        No obligation. By submitting, you agree to be contacted by Nexluit Services. See our <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
    </form>
  );
}
