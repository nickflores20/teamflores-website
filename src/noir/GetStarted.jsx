// /get-started: the residential lead intake. One question per screen, the old quote form's questions, options, order and branches
// (src/content/intake.js, INTAKE.md). White full-page view, large tiles, a thin progress bar with "Step X of N".
// - Tiles are real radio buttons: arrow keys move between them, Enter or Next goes on, a tap or click goes on by itself.
// - Focus moves to each new question, and the step is announced to screen readers.
// - Progress is kept in sessionStorage (wrapped in try/catch) so a refresh keeps the answers; it is cleared after a successful submit.
// - A zip code outside Nick's licensed states ends the flow with a polite message. No contact details are asked for there.
// - Submits to /api/lead with lead_type "residential" and every answer as its own field. If the lead is not delivered, the visitor is
//   told to call or email Nick (src/lib/lead.js). No rates, payments or approval promises anywhere.
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Page, { Pending } from './Noir';
import { OFFICER, COMPANY, CONSENT_TEXT, CONSENT_VERSION, NICK_LICENSES } from '../config/site';
import { stateName } from '../content/states';
import { STEPS, CONTACT_FIELDS, stepsFor, goalFor, validZip, stateOfZip } from '../content/intake';
import { postLead, LEAD_FALLBACK } from '../lib/lead';
import { ctaUrl } from '../lib/cta';

const KEY = 'nf-intake-v1';
const SUNNYHILL_SITE = 'https://www.sunnyhillfinancial.com/';
const SSN_LIKE = /\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/;
const LICENSED = NICK_LICENSES.map((l) => l.code);
const GOAL_TO_LOAN = { buy: 'purchase', refinance: 'refinance', equity: 'heloc' };

const load = () => {
  try { return JSON.parse(window.sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
};
const save = (v) => {
  try { window.sessionStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage blocked: the flow still works for this visit */ }
};
const clear = () => {
  try { window.sessionStorage.removeItem(KEY); } catch { /* nothing to clear */ }
};

const formatPhone = (raw) => {
  const d = raw.replace(/\D/g, '').slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};
const fieldError = (key, v) => {
  const t = String(v || '').trim();
  if (key === 'firstName' || key === 'lastName') return t.length < 1 ? 'Please enter your name.' : SSN_LIKE.test(t) ? 'Please do not enter sensitive numbers.' : '';
  if (key === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? '' : 'Please enter a valid email address.';
  if (key === 'phone') return t.replace(/\D/g, '').length === 10 ? '' : 'Please enter a 10-digit phone number.';
  return '';
};

// A short note at the top of the step after certain answers (kept from the old form, without its claims).
const noteFor = (prevKey, answers) => {
  if (prevKey === 'loanType' && answers.loanType === 'va') return 'Thank you for your service. You are in the right place.';
  if (prevKey === 'loanType' && answers.loanType === 'heloc') return 'Nick will walk you through the ways to use your equity, such as a cash-out refinance. Your home secures any loan against it.';
  if (prevKey === 'creditScore' && answers.creditScore === 'below_600') return 'Thanks for being upfront. Nick will go over your options with you.';
  return '';
};

const NickPhoto = ({ size = 120 }) => (
  <picture>
    <source type="image/avif" srcSet="/brand_assets/nick-336.avif" />
    <source type="image/webp" srcSet="/brand_assets/nick-336.webp" />
    <img className="q-nick" src="/brand_assets/nick-336.webp" alt={`${OFFICER.name}, ${OFFICER.title} at ${COMPANY.name}`} width={size} height={Math.round((size * 424) / 336)} loading="lazy" decoding="async" />
  </picture>
);

export default function GetStarted() {
  const { search } = useLocation();
  // The first render matches the prerendered page (step 1, empty). Saved progress, or the goal and state chosen on the home page, are
  // applied right after, in the browser.
  const [st, setSt] = useState({ i: 0, sub: 0, answers: {}, contact: {}, picked: '', done: null, outside: false, ready: false });
  useEffect(() => {
    const saved = load();
    const q = new URLSearchParams(search);
    const fresh = { answers: { loanType: GOAL_TO_LOAN[q.get('goal')] || '' }, picked: q.get('state') || '' };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring browser-only state once, after hydration
    setSt((p) => ({ ...p, ...(saved && saved.answers ? { i: saved.i || 0, sub: saved.sub || 0, answers: saved.answers, contact: saved.contact || {}, picked: saved.picked || '', outside: Boolean(saved.outside) } : fresh), ready: true }));
  }, [search]);
  const [error, setError] = useState('');
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const head = useRef(null);
  const pointer = useRef(false);
  const moved = useRef(false);

  const path = stepsFor(st.answers.loanType);
  const i = Math.min(st.i, path.length - 1);
  const step = path[i];
  const owner = ['refinance', 'heloc', 'reverse'].includes(st.answers.loanType);

  useEffect(() => { if (st.ready && !st.done) save({ i: st.i, sub: st.sub, answers: st.answers, contact: st.contact, picked: st.picked, outside: st.outside }); }, [st]);
  // Focus the new question after every move (not on the first view, so the page does not jump on load).
  useEffect(() => {
    if (moved.current && head.current) head.current.focus();
  }, [st.i, st.sub, st.outside, st.done]);

  const go = (patch) => { moved.current = true; setError(''); setSt((p) => ({ ...p, ...patch })); };
  const next = () => {
    if (step.kind === 'zip') {
      const z = String(st.answers.zip || '').trim();
      if (!validZip(z)) { setError('Please enter a 5-digit zip code.'); return; }
      const s = stateOfZip(z);
      if (!LICENSED.includes(s)) { go({ outside: true }); return; }
    } else if (step.options && !st.answers[step.key]) { setError('Please choose one.'); return; }
    go({ i: i + 1, sub: 0 });
  };
  const back = () => {
    if (st.outside) { go({ outside: false }); return; }
    if (step.kind === 'contact' && st.sub > 0) { go({ sub: st.sub - 1 }); return; }
    if (i > 0) go({ i: i - 1, sub: 0 });
  };
  const skip = () => { go({ i: i + 1, sub: 0, answers: { ...st.answers, [step.key]: '' } }); };
  const choose = (key, v) => {
    setError('');
    setSt((p) => ({ ...p, answers: { ...p.answers, [key]: v } }));
    // A tap or a click goes on by itself; arrow keys only move the choice (Enter or Next goes on).
    if (pointer.current) {
      pointer.current = false;
      moved.current = true;
      window.setTimeout(() => setSt((p) => ({ ...p, i: Math.min(p.i + 1, stepsFor(p.answers.loanType).length - 1), sub: 0 })), 160);
    }
  };

  const submit = async () => {
    const f = CONTACT_FIELDS[st.sub];
    const err = fieldError(f.key, st.contact[f.key]);
    if (err) { setError(err); return; }
    if (st.sub < CONTACT_FIELDS.length - 1) { go({ sub: st.sub + 1 }); return; }
    if (!consent) { setError('Please check the box to agree to be contacted.'); return; }
    setSending(true);
    const zipState = stateOfZip(st.answers.zip);
    const params = new URLSearchParams(window.location.search);
    const utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => { if (params.get(k)) utm[k] = params.get(k); });
    const answers = { ...st.answers, firstName: st.contact.firstName.trim(), lastName: st.contact.lastName.trim() };
    const r = await postLead({
      lead_type: 'residential',
      name: `${answers.firstName} ${answers.lastName}`.trim(),
      email: st.contact.email.trim(),
      phone: st.contact.phone.trim(),
      state: `${stateName(zipState)} ${answers.zip}`,
      goal: goalFor(answers.loanType),
      answers,
      consent: true, consentVersion: CONSENT_VERSION, consentText: CONSENT_TEXT,
      page: 'get-started', pageUrl: window.location.href.split('#')[0], utm,
    });
    setSending(false);
    if (r.kind === 'error') { setError(`${r.message} You can also call ${OFFICER.name} at ${OFFICER.phoneDisplay}.`); return; }
    clear();
    moved.current = true;
    setSt((p) => ({ ...p, done: r.kind }));
  };

  const errId = error ? 'q-err' : undefined;
  const headingId = 'q-h';
  const count = (
    <div className="q-progress">
      <p className="q-count" aria-live="polite">Step {i + 1} of {path.length}</p>
      <div className="q-bar" aria-hidden="true"><span style={{ width: `${((i + 1) / path.length) * 100}%` }} /></div>
    </div>
  );

  // ── after submit ──
  if (st.done) {
    return (
      <Page>
        <section className="q-page" aria-labelledby={headingId}>
          <div className="q-wrap q-done">
            <NickPhoto size={160} />
            <h1 id={headingId} ref={head} tabIndex={-1}>{st.done === 'sent' ? 'Thanks. Nick will reach out soon.' : LEAD_FALLBACK}</h1>
            <p>Questions before then? Call Nick at <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>.</p>
            <p className="q-actions">
              <a className="r-btn r-btn--primary" href={ctaUrl('checkPricing', 'get-started-done')} rel="noopener">Check Pricing</a>
              <Link className="r-btn r-btn--outline" to="/calculators">Explore calculators</Link>
            </p>
            <p className="q-fine">This was not a loan application and is not a commitment to lend. {COMPANY.legalName}, NMLS #{COMPANY.nmls}. {OFFICER.name}, NMLS #{OFFICER.nmls}.</p>
          </div>
        </section>
      </Page>
    );
  }

  // ── zip outside Nick's states ──
  if (st.outside) {
    return (
      <Page>
        <section className="q-page" aria-labelledby={headingId}>
          <div className="q-wrap">
            <h1 id={headingId} ref={head} tabIndex={-1}>Nick isn&apos;t licensed in your state yet. Here&apos;s what you can do.</h1>
            <p className="q-lead">A loan officer can only help with a home in a state where they are licensed. Zip code {st.answers.zip} is outside the states Nick serves.</p>
            <ul className="q-list">
              <li><a className="n-link" href={SUNNYHILL_SITE} target="_blank" rel="noopener noreferrer">Visit SunnyHill Financial&apos;s main site</a> to find a loan officer licensed where the home is.</li>
              <li>See <Link className="n-link" to="/where-we-lend">the states where Nick lends</Link>.</li>
              <li>Moving to one of those states? Read <Link className="n-link" to="/buy/relocation">moving to a new state</Link>.</li>
            </ul>
            <p className="q-nav"><button type="button" className="q-back" onClick={back}>Back: change the zip code</button></p>
          </div>
        </section>
      </Page>
    );
  }

  const prev = i > 0 ? path[i - 1].key : '';
  const note = noteFor(prev, st.answers);
  const q = owner && step.ownerQ ? step.ownerQ : step.q;

  return (
    <Page>
      <section className="q-page" aria-labelledby={headingId}>
        <div className="q-wrap">
          {count}
          {note && <p className="q-note" role="status">{note}</p>}
          <form noValidate onSubmit={(e) => { e.preventDefault(); if (step.kind === 'contact') submit(); else next(); }}>
            {step.kind === 'zip' && (
              <>
                <h1 id={headingId} ref={head} tabIndex={-1}><label htmlFor="q-zip">{q}</label></h1>
                <p className="q-lead" id="q-zip-hint">{step.hint}{st.picked && LICENSED.includes(st.picked) ? ` You picked ${stateName(st.picked)}.` : ''}</p>
                <input id="q-zip" className="q-input" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={st.answers.zip || ''}
                  aria-describedby={['q-zip-hint', errId].filter(Boolean).join(' ')} aria-invalid={error ? 'true' : undefined}
                  onChange={(e) => { setError(''); const v = e.target.value.replace(/\D/g, '').slice(0, 5); setSt((p) => ({ ...p, answers: { ...p.answers, zip: v } })); }} />
              </>
            )}
            {step.options && (
              <fieldset className="q-fieldset" aria-labelledby={headingId} aria-describedby={errId}>
                <h1 id={headingId} ref={head} tabIndex={-1}>{q}</h1>
                {step.hint && <p className="q-lead">{step.hint}</p>}
                <div className={`q-tiles q-tiles--${step.cols || 2}`}>
                  {step.options.map(([v, label]) => (
                    <label key={v} className="q-tile" onPointerDown={() => { pointer.current = true; }}>
                      <input type="radio" name={step.key} value={v} checked={st.answers[step.key] === v} onChange={() => choose(step.key, v)} />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {step.kind === 'contact' && (() => {
              const f = CONTACT_FIELDS[st.sub];
              return (
                <>
                  <h1 id={headingId} ref={head} tabIndex={-1}>{q}</h1>
                  <p className="q-lead">{st.sub + 1} of {CONTACT_FIELDS.length}: {f.label.toLowerCase()}. We never ask for your Social Security number here.</p>
                  <label className="q-label" htmlFor={`q-${f.key}`}>{f.label}</label>
                  <input id={`q-${f.key}`} key={f.key} className="q-input" type={f.type} autoComplete={f.autoComplete} inputMode={f.type === 'tel' ? 'tel' : undefined}
                    value={st.contact[f.key] || ''} aria-invalid={error ? 'true' : undefined} aria-describedby={errId}
                    onChange={(e) => { setError(''); const v = f.type === 'tel' ? formatPhone(e.target.value) : e.target.value; setSt((p) => ({ ...p, contact: { ...p.contact, [f.key]: v } })); }} />
                  {st.sub === CONTACT_FIELDS.length - 1 && (
                    <div className="q-consent">
                      <label>
                        <input type="checkbox" checked={consent} onChange={(e) => { setError(''); setConsent(e.target.checked); }} required aria-describedby="q-privacy" />
                        <span>{CONSENT_TEXT}</span>
                      </label>
                      <p id="q-privacy" className="q-fine">See our <Link className="n-link" to="/privacy">Privacy Policy</Link>. This is not a loan application and not a commitment to lend.</p>
                    </div>
                  )}
                </>
              );
            })()}
            {error && <p id="q-err" className="q-err" role="alert">{error}</p>}
            <div className="q-nav">
              {(i > 0 || st.sub > 0) && <button type="button" className="q-back" onClick={back}>Back</button>}
              {step.optional && <button type="button" className="q-skip" onClick={skip}>Skip</button>}
              <button type="submit" className="r-btn r-btn--primary q-next" disabled={sending}>
                {step.kind === 'contact' && st.sub === CONTACT_FIELDS.length - 1 ? (sending ? 'Sending...' : 'Send to Nick') : 'Next'}
              </button>
            </div>
          </form>
          <p className="q-fine q-foot">No rates or payments are quoted here, and nothing here is an offer or a commitment to lend. <Pending>COMPLIANCE: the intake keeps the old form&apos;s self-estimate options, including credit score ranges and down payment shares (INTAKE.md). Confirm they can stay</Pending></p>
        </div>
      </section>
    </Page>
  );
}

// Kept for tests: the number of steps on the purchase path.
export const PURCHASE_STEPS = STEPS.length;
