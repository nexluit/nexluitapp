import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// Accessible form fields: label, required marker, error message linked by aria-describedby.
export function Field({ label, name, required, error, hint, children }) {
  return (
    <div className="field">
      {label && (
        <label htmlFor={name}>
          {label}
          {required && <span className="req" aria-hidden="true">*</span>}
        </label>
      )}
      {children}
      {hint && !error && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error" id={`${name}-error`}>{error}</span>}
    </div>
  );
}

export const Input = ({ label, required, error, hint, ...props }) => (
  <Field label={label} name={props.name} required={required} error={error} hint={hint}>
    <input className="input" required={required} {...props} />
  </Field>
);

// Password box with a button that shows or hides what was typed.
export function PasswordInput({ label, required, error, hint, ...props }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  const action = `${visible ? 'Hide' : 'Show'} ${(label || 'password').toLowerCase()}`;
  return (
    <Field label={label} name={props.name} required={required} error={error} hint={hint}>
      <div className="password-field">
        <input className="input" required={required} autoCapitalize="none" autoCorrect="off" spellCheck={false} {...props} type={visible ? 'text' : 'password'} />
        <button type="button" className="password-field__toggle" onClick={() => setVisible((v) => !v)} aria-label={action} title={action} aria-controls={props.id}>
          <Icon size={20} aria-hidden="true" />
        </button>
      </div>
    </Field>
  );
}

export const Textarea = ({ label, required, error, hint, ...props }) => (
  <Field label={label} name={props.name} required={required} error={error} hint={hint}>
    <textarea className="textarea" required={required} {...props} />
  </Field>
);

export const Select = ({ label, required, error, hint, options = [], placeholder, ...props }) => (
  <Field label={label} name={props.name} required={required} error={error} hint={hint}>
    <select className="select" required={required} {...props}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((o) => (typeof o === 'string' ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>))}
    </select>
  </Field>
);

// Hidden honeypot field: humans never see it, bots often fill it.
export const Honeypot = ({ value, onChange }) => (
  <div className="hp-field" aria-hidden="true">
    <label htmlFor="website">Website</label>
    <input id="website" name="website" tabIndex={-1} autoComplete="off" value={value || ''} onChange={onChange} />
  </div>
);
