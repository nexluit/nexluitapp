// Dark "get started" panel: next steps and direct contacts on the left, the enquiry form on the right.
import { Clock, Mail, Phone } from 'lucide-react';
import ConsultationForm from './ConsultationForm.jsx';
import WhatsAppIcon from '../shared/WhatsAppIcon.jsx';
import { useSite } from '../../context/SiteContext.jsx';
import { telHref, waLink } from '../../utils/siteContent.js';

const NEXT_STEPS = [
  { title: 'We call you back', text: 'A short call to understand your goal.' },
  { title: 'You get it in writing', text: 'Scope or document checklist, with the fee.' },
  { title: 'Work starts on your approval', text: 'Nothing begins until you say yes.' },
];

export default function EnquiryPanel({ id, eyebrow, title, lead, children, ...formProps }) {
  const { settings } = useSite();
  const c = settings?.contact || {};
  return (
    <section className="section" id="get-started" aria-labelledby={id} style={{ scrollMarginTop: 80 }}>
      <div className="container">
        <div className="consult">
          <div className="consult__info">
            <div className="eyebrow">{eyebrow}</div>
            <h2 id={id}>{title}</h2>
            <p className="lead">{lead}</p>
            {children}
            <h3 className="consult__label">What happens next</h3>
            <ol className="consult__steps">
              {NEXT_STEPS.map((s, i) => (
                <li key={s.title}><span aria-hidden="true">{i + 1}</span><div><strong>{s.title}</strong><p>{s.text}</p></div></li>
              ))}
            </ol>
            <div className="consult__contact">
              <p><Clock size={16} aria-hidden="true" /> We usually reply within one working day</p>
              <ul>
                {c.phone && <li><a href={telHref(c.phone)}><Phone size={16} aria-hidden="true" /> {c.phone}</a></li>}
                {c.whatsapp && <li><a href={waLink(c.whatsapp, 'Hi Nexluit Services, I would like to discuss a requirement.')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} /> WhatsApp</a></li>}
                {c.email && <li><a href={`mailto:${c.email}`}><Mail size={16} aria-hidden="true" /> {c.email}</a></li>}
              </ul>
            </div>
          </div>
          <div className="card" data-hide-sticky>
            <ConsultationForm compact {...formProps} />
          </div>
        </div>
      </div>
    </section>
  );
}
