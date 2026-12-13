import { useLocation } from 'react-router-dom';
import useForm, { isEmail, isPhone } from '../../hooks/useForm.js';
import { submitLead } from '../../api/index.js';
import { Input, Textarea, Select, Honeypot } from '../ui/Field.jsx';
import { Spinner } from '../ui/States.jsx';
import FormSuccess from './FormSuccess.jsx';

const validate = (v) => ({
  name: v.name.trim().length < 2 ? 'Please enter your name' : '',
  phone: !isPhone(v.phone) ? 'Please enter a valid phone number' : '',
  email: v.email && !isEmail(v.email) ? 'Please enter a valid email address' : '',
});

// Service-page enquiry form. service = { slug, name }, division = 'technology' | 'compliance'
export default function LeadForm({ service, idPrefix = 'lead', division = 'compliance' }) {
  const location = useLocation();
  const isTech = division === 'technology';
  const { bind, errors, handleSubmit, submitting, success, formError, reset } = useForm(
    { name: '', phone: '', email: '', city: '', company: '', timeline: '', message: '', website: '' },
    validate
  );
  // Prefix ids so two forms on one page don't share ids.
  const b = (name) => ({ ...bind(name), id: `${idPrefix}-${name}`, 'aria-describedby': errors[name] ? `${idPrefix}-${name}-error` : undefined });

  if (success) return <FormSuccess message={success.message} onReset={reset} />;

  return (
    <form
      className="form form--compact"
      noValidate
      onSubmit={handleSubmit((v) =>
        submitLead({ ...v, division, service: service?.slug, serviceName: service?.name, sourcePage: location.pathname })
      )}
    >
      {formError && <div className="form-alert form-alert--error" role="alert">{formError}</div>}
      <Input label="Full name" required autoComplete="name" error={errors.name} {...b('name')} name={`${idPrefix}-name`} />
      <div className="form-row">
        <Input label="Phone" required type="tel" inputMode="tel" autoComplete="tel" error={errors.phone} {...b('phone')} name={`${idPrefix}-phone`} />
        {isTech
          ? <Input label="Company" autoComplete="organization" placeholder="Optional" {...b('company')} name={`${idPrefix}-company`} />
          : <Input label="City" autoComplete="address-level2" {...b('city')} name={`${idPrefix}-city`} />}
      </div>
      <Input label="Email" type="email" autoComplete="email" error={errors.email} {...b('email')} name={`${idPrefix}-email`} />
      {isTech && (
        <Select
          label="Timeline"
          placeholder="When do you want to start? (optional)"
          options={[
            { value: 'Immediate', label: 'Immediate' },
            { value: 'Within 1-3 months', label: 'Within 1–3 months' },
            { value: 'Exploring options', label: 'Exploring options' },
          ]}
          {...b('timeline')}
          name={`${idPrefix}-timeline`}
        />
      )}
      <Textarea
        label={isTech ? 'Project requirement' : 'Message'}
        rows={2}
        placeholder={isTech ? 'Features, users or integrations needed (optional)' : 'Anything we should know? (optional)'}
        {...b('message')}
        name={`${idPrefix}-message`}
      />
      <Honeypot {...bind('website')} />
      <button type="submit" className="btn btn--primary btn--block lead-card__submit" disabled={submitting}>
        {submitting ? <><Spinner /> Sending…</> : isTech ? 'Request Scope & Quote' : 'Get Started'}
      </button>
      <p className="field-hint lead-card__note">
        {isTech
          ? 'No obligation. Receive a clear scope and quotation after a discovery call.'
          : 'No obligation. A Nexluit Services expert will call you to explain the checklist and fees.'}
      </p>
    </form>
  );
}
