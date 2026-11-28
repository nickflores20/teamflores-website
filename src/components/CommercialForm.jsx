// Commercial inquiry form for the LeyLine Lending page. It posts to the same /api/lead endpoint as the home loan form, with
// lead_type "commercial". The endpoint (on hold, not changed here) keeps only its own fields, so every commercial detail is also written into
// the message ("note"), which is what the notification email to Nick carries. See LEADS.md before changing the endpoint.
import { useState } from 'react';
import { OFFICER, CONSENT_TEXT, CONSENT_VERSION } from '../config/site';

export const PROJECT_TYPES = ['Acquisition', 'Construction', 'Bridge', 'Refinance', 'Data center', 'Infrastructure or power', 'Hospitality', 'Other'];
const SSN_LIKE = /\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/;

export default function CommercialForm({ id = 'commercial-form' }) {
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [demo, setDemo] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries());
    const consent = form.elements.consent.checked;

    const next = {};
    if (!d.name || d.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!d.company || d.company.trim().length < 2) next.company = 'Please enter the company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '')) next.email = 'Please enter a valid email address.';
    if (!/^\+?[\d\s().-]{10,}$/.test(d.phone || '')) next.phone = 'Please enter a valid phone number.';
    if (!d.projectType) next.projectType = 'Please choose a project type.';
    if (!d.location || d.location.trim().length < 2) next.location = 'Please enter the project location.';
    if (SSN_LIKE.test(`${d.description} ${d.location} ${d.dealSize}`)) next.description = 'Please do not include a Social Security number or other sensitive numbers.';
    if (!consent) next.consent = 'Please check the box to continue.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const note = [
      'COMMERCIAL INQUIRY (LeyLine Lending)',
      `Company: ${d.company.trim()}`,
      `Project type: ${d.projectType}`,
      `Project location: ${d.location.trim()}`,
      `Estimated deal size: ${(d.dealSize || '').trim() || 'not given'}`,
      `Timeline: ${(d.timeline || '').trim() || 'not given'}`,
      `Description: ${(d.description || '').trim() || 'not given'}`,
    ].join('\n').slice(0, 1000);

    setStatus('sending');
    setMessage('');
    const params = new URLSearchParams(window.location.search);
    const utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => { if (params.get(k)) utm[k] = params.get(k); });

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead_type: 'commercial',
          name: d.name.trim(), email: d.email.trim(), phone: d.phone.trim(),
          location: d.location.trim(),
          // The endpoint only accepts its home loan goals; "Not sure yet" is the neutral one. The message says it is commercial.
          goal: 'Not sure yet',
          timeline: (d.timeline || '').trim(),
          company: d.company.trim(), projectType: d.projectType, dealSize: (d.dealSize || '').trim(), description: (d.description || '').trim(),
          note, consent: true, website: d.website || '',
          page: 'commercial-financing', pageUrl: window.location.href.split('#')[0], utm, consentVersion: CONSENT_VERSION, consentText: CONSENT_TEXT,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setDemo(Boolean(json.mock || json.demo));
      setStatus('done');
      form.reset();
    } catch (err) {
      setStatus('error');
      setMessage(`${err.message || 'Something went wrong.'} You can also call ${OFFICER.name} directly at ${OFFICER.phoneDisplay}.`);
    }
  };

  const err = (k) => (errors[k] ? <p id={`${id}-${k}-err`} role="alert" className="n-err">{errors[k]}</p> : null);
  const inv = (k) => ({ 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined });
  const field = (k, label, props = {}) => (
    <div>
      <label className="n-label" htmlFor={`${id}-${k}`}>{label}</label>
      <input id={`${id}-${k}`} name={k} type="text" className="n-field" {...inv(k)} {...props} />
      {err(k)}
    </div>
  );

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="n-form">
      <p className="n-eyebrow" aria-hidden="true">Submit a deal</p>
      <h2 id={`${id}-title`}>Send a commercial inquiry</h2>
      <p className="n-form__intro">
        A short summary is enough to start. Please do not include Social Security numbers, account numbers or other sensitive details.
        This is not a loan application.
      </p>
      {status === 'done' ? (
        <div role="status" className="n-done">
          {demo ? <p><strong>Mockup mode. Nothing was sent.</strong></p> : (
            <>
              <p><strong>Thanks, your inquiry was sent.</strong></p>
              <p>The team will follow up. This inquiry is not a loan application or a commitment to lend.</p>
            </>
          )}
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="n-form__grid">
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
            <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="n-form__two">
            {field('name', 'Full name', { autoComplete: 'name' })}
            {field('company', 'Company', { autoComplete: 'organization' })}
          </div>
          <div className="n-form__two">
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
            {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
          </div>
          <div className="n-form__two">
            <div>
              <label className="n-label" htmlFor={`${id}-projectType`}>Project type</label>
              <select id={`${id}-projectType`} name="projectType" defaultValue="" className="n-field" {...inv('projectType')}>
                <option value="" disabled>Select one</option>
                {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              {err('projectType')}
            </div>
            {field('location', 'Project location (city and state)')}
          </div>
          <div className="n-form__two">
            {field('dealSize', 'Estimated deal size (optional)')}
            {field('timeline', 'Timeline (optional)')}
          </div>
          <div>
            <label className="n-label" htmlFor={`${id}-description`}>Short description (optional)</label>
            <textarea id={`${id}-description`} name="description" rows={4} maxLength={600} className="n-field" {...inv('description')} />
            {err('description')}
          </div>
          <div>
            <label className="n-consent">
              <input type="checkbox" name="consent" {...inv('consent')} />
              <span>{CONSENT_TEXT}</span>
            </label>
            {err('consent')}
          </div>
          {status === 'error' && <p role="alert" className="n-err"><strong>{message}</strong></p>}
          <div>
            <button type="submit" disabled={status === 'sending'} className="n-btn n-btn--primary" style={{ opacity: status === 'sending' ? 0.7 : 1 }}>
              {status === 'sending' ? 'Sending...' : 'Send Inquiry'}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
