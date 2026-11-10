// Guided "Get started" flow: one question per screen, a progress bar, a back button, big tap targets.
// Answers live in memory only (React state). No tracking pixels. It never asks for a Social Security number, date of birth,
// income, credit or account numbers, and it never says anyone is approved or qualified.
// It submits through the existing /api/lead handler (the same one the contact form uses).
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Page, { Pending } from './Noir';
import { Icon } from './icons';
import { Stock } from './stock';
import { GuessLine } from './GuessNote';
import { useGeoState } from '../lib/useGeoState';
import { OFFICER, COMPANY, CONSENT_TEXT, CONSENT_VERSION, CALENDLY_URL } from '../config/site';
import { nickStateCodes, companyOnlyStateCodes } from '../content/states';
import { US_STATES as MAP_STATES } from '../content/us-state-names.generated';

const GOALS = [
  { v: 'Buy a home', icon: 'house', label: 'Buying a home', text: 'You want to buy, or you are looking.' },
  { v: 'Refinance my home', icon: 'refresh', label: 'Refinancing', text: 'You own a home and want a new loan to replace your current one.' },
  { v: 'Access my equity', icon: 'wallet', label: 'Access my equity', text: 'You own a home and want to look at borrowing against it.' },
];
const TIMING = ['As soon as possible', 'In the next few months', 'In six months or more', 'I am just researching'];
const BEST = ['Morning', 'Afternoon', 'Evening', 'Any time'];
const SSN_LIKE = /\b\d{3}[- ]?\d{2}[- ]?\d{4}\b/;

const TOTAL = 4;
// A state page or the home hero card sends people here with ?state=NV and ?goal=buy|refinance|equity, so those answers are already chosen.
// They can still go back and change them.
const GOAL_FROM_QUERY = { buy: 'Buy a home', refinance: 'Refinance my home', equity: 'Access my equity' };
const preset = () => {
  if (typeof window === 'undefined') return { goal: '', state: '' };
  const p = new URLSearchParams(window.location.search);
  const q = (p.get('state') || '').toUpperCase();
  return { goal: GOAL_FROM_QUERY[p.get('goal')] || '', state: MAP_STATES.some((s) => s.code === q) ? q : '' };
};

export default function GetStarted() {
  // The step and the slide direction travel together: forward when the number goes up, back when it goes down.
  const [nav, setNav] = useState({ step: 1, dir: 'fwd' });
  const { step, dir } = nav;
  const setStep = (v) => setNav((n) => { const next = typeof v === 'function' ? v(n.step) : v; return { step: next, dir: next >= n.step ? 'fwd' : 'back' }; });
  const [a, setA] = useState(() => ({ goal: '', state: '', timing: '', name: '', phone: '', email: '', best: 'Any time', consent: false }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [message, setMessage] = useState('');
  const [mock, setMock] = useState(false);
  const head = useRef(null);
  const first = useRef(true);
  const nick = nickStateCodes();
  const others = companyOnlyStateCodes();
  const stateName = (MAP_STATES.find((s) => s.code === a.state) || {}).name || '';
  const notLicensed = a.state && !nick.includes(a.state);

  // Apply ?goal and ?state after the first render (the static page has no query, so hydration must match it).
  // With a goal chosen the first question is already answered; with a state too, the second is.
  useEffect(() => {
    const pre = preset();
    if (!pre.goal && !pre.state) return;
    /* eslint-disable react-hooks/set-state-in-effect -- the query is only known on the client, after hydration */
    setA((p) => ({ ...p, goal: pre.goal || p.goal, state: pre.state || p.state }));
    if (pre.goal) setStep(pre.state ? 3 : 2);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Move focus to the new question when the screen changes, so keyboard and screen reader users land on it.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (head.current) head.current.focus();
  }, [step]);

  const set = (k, v) => setA((p) => ({ ...p, [k]: v }));
  const { guess, pick } = useGeoState(a.state, (code) => set('state', code));
  const choose = (k, v) => { set(k, v); setStep((s) => s + 1); };

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    if (a.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^\+?[\d\s().-]{10,}$/.test(a.phone)) next.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email)) next.email = 'Please enter a valid email address.';
    if (SSN_LIKE.test(`${a.name} ${a.email}`)) next.name = 'Please do not enter a Social Security number or other sensitive numbers.';
    if (!a.consent) next.consent = 'Please check the box to continue.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus('sending');
    setMessage('');
    const params = new URLSearchParams(window.location.search);
    const utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => { if (params.get(k)) utm[k] = params.get(k); });
    const note = notLicensed ? 'Nick is not licensed in this state. Point the visitor to the right person.' : '';
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: a.name, email: a.email, phone: a.phone, state: stateName, goal: a.goal, timeline: a.timing, preferredContactTime: a.best, note, consent: true, consentVersion: CONSENT_VERSION, consentText: CONSENT_TEXT, page: 'get-started', pageUrl: window.location.href.split('#')[0], utm }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setMock(Boolean(json.mock));
      setStatus('done');
      setStep(5);
    } catch (err) {
      setStatus('error');
      setMessage(`${err.message || 'Something went wrong.'} You can also call ${OFFICER.name} directly at ${OFFICER.phoneDisplay}.`);
    }
  };

  const err = (k) => (errors[k] ? <p id={`gs-${k}-err`} role="alert" className="n-err n-err--light">{errors[k]}</p> : null);
  const inv = (k) => ({ 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `gs-${k}-err` : undefined });
  const done = step === 5;
  const q = (children) => <h2 className="n-flow__q" tabIndex={-1} ref={head}>{children}</h2>;

  return (
    <Page>
      <section className="n-flow" aria-labelledby="gs-h1">
        <div className="n-wrap n-flow__in">
          <h1 id="gs-h1" className="n-flow__h1">Get started</h1>
          {!done && (
            <div className="n-progress" role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={TOTAL} aria-valuenow={step} aria-valuetext={`Step ${step} of ${TOTAL}`}>
              <div className="n-progress__track"><span style={{ transform: `scaleX(${step / TOTAL})` }} /></div>
              <p>Step {step} of {TOTAL}</p>
            </div>
          )}

          <div key={step} className={`n-step n-step--${dir}`}>
          {step === 1 && (
            <div>
              {q(<>What do you want to do?</>)}
              <div className="n-choices">
                {GOALS.map((g) => (
                  <button key={g.v} type="button" className="n-choice" onClick={() => choose('goal', g.v)}>
                    <span className="t"><Icon name={g.icon} size="md" className="n-i--accent" />{g.label}</span><span className="d">{g.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={(e) => { e.preventDefault(); if (a.state) setStep(3); }}>
              {q(<>Which state is the home in?</>)}
              <label className="n-label" htmlFor="gs-state"><Icon name="pin" size="sm" /> State</label>
              <GuessLine guess={guess} selectId="gs-state" />
              <select id="gs-state" className="n-field n-field--big" value={a.state} onChange={(e) => { pick(); set('state', e.target.value); }} required>
                <option value="">Choose a state</option>
                {nick.length > 0 && (
                  <optgroup label="Nick Flores is licensed in">
                    {nick.map((c) => <option key={`n-${c}`} value={c}>{MAP_STATES.find((s) => s.code === c)?.name}</option>)}
                  </optgroup>
                )}
                {others.length > 0 && (
                  <optgroup label={`${COMPANY.name} is also licensed in`}>
                    {others.map((c) => <option key={`c-${c}`} value={c}>{MAP_STATES.find((s) => s.code === c)?.name}</option>)}
                  </optgroup>
                )}
                <optgroup label={nick.length + others.length ? 'All other states' : 'All states'}>
                  {MAP_STATES.filter((s) => !nick.includes(s.code) && !others.includes(s.code)).map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}
                </optgroup>
              </select>
              {notLicensed && (
                <p className="n-notice" role="status">
                  Nick is not licensed in that state. <a className="n-link" href={OFFICER.phoneHref}>Call us</a> and we will point you to the right person. You can still continue.
                </p>
              )}
              <div className="n-flow__nav">
                <button type="button" className="n-btn n-btn--outline" onClick={() => setStep(1)}>Back</button>
                <button type="submit" className="n-btn n-btn--primary" disabled={!a.state}>Continue</button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div>
              {q(<>When do you want to move forward?</>)}
              <div className="n-choices">
                {TIMING.map((t) => <button key={t} type="button" className="n-choice" onClick={() => choose('timing', t)}><span className="t"><Icon name="calendar" size="md" className="n-i--accent" />{t}</span></button>)}
              </div>
              <div className="n-flow__nav"><button type="button" className="n-btn n-btn--outline" onClick={() => setStep(2)}>Back</button></div>
            </div>
          )}

          {step === 4 && (
            <form onSubmit={submit} noValidate>
              {q(<>How can Nick reach you?</>)}
              {notLicensed && (
                <p className="n-notice" role="status">
                  Nick is not licensed in {stateName}. <a className="n-link" href={OFFICER.phoneHref}>Call us</a> and we will point you to the right person. You can still send this.
                </p>
              )}
              <div className="n-form__grid">
                <div>
                  <label className="n-label" htmlFor="gs-name"><Icon name="user" size="sm" /> Full name</label>
                  <input id="gs-name" className="n-field n-field--big" autoComplete="name" value={a.name} onChange={(e) => set('name', e.target.value)} {...inv('name')} />
                  {err('name')}
                </div>
                <div>
                  <label className="n-label" htmlFor="gs-phone"><Icon name="phone" size="sm" /> Phone</label>
                  <input id="gs-phone" type="tel" inputMode="tel" className="n-field n-field--big" autoComplete="tel" value={a.phone} onChange={(e) => set('phone', e.target.value)} {...inv('phone')} />
                  {err('phone')}
                </div>
                <div>
                  <label className="n-label" htmlFor="gs-email"><Icon name="mail" size="sm" /> Email</label>
                  <input id="gs-email" type="email" className="n-field n-field--big" autoComplete="email" value={a.email} onChange={(e) => set('email', e.target.value)} {...inv('email')} />
                  {err('email')}
                </div>
                <div>
                  <label className="n-label" htmlFor="gs-best"><Icon name="clock" size="sm" /> Best time to call</label>
                  <select id="gs-best" className="n-field n-field--big" value={a.best} onChange={(e) => set('best', e.target.value)}>
                    {BEST.map((b) => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="n-consent n-consent--light">
                    <input type="checkbox" checked={a.consent} onChange={(e) => set('consent', e.target.checked)} aria-invalid={errors.consent ? 'true' : undefined} />
                    <span>{CONSENT_TEXT} <Pending>COMPLIANCE: VERIFY COMPLIANCE: approve this consent wording</Pending></span>
                  </label>
                  {err('consent')}
                </div>
              </div>
              <p className="n-note" style={{ marginTop: 16 }}>This is not a loan application. We never ask for your Social Security number, date of birth, income, credit or account numbers here.</p>
              {status === 'error' && <p role="alert" className="n-err n-err--light" style={{ marginTop: 12 }}>{message}</p>}
              <div className="n-flow__nav">
                <button type="button" className="n-btn n-btn--outline" onClick={() => setStep(3)}>Back</button>
                <button type="submit" className="n-btn n-btn--primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send to Nick'}</button>
              </div>
            </form>
          )}

          {done && (
            <div>
              {q(<>Thanks{a.name ? `, ${a.name.trim().split(' ')[0]}` : ''}. Nick will be in touch.</>)}
              <p>
                Nick, or someone on his team at {COMPANY.name}, will call you at the number you gave. You said {a.best.toLowerCase()} is best. If you would rather talk now,
                call <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>.{' '}
                <Pending>NICK: say who will contact the visitor and how soon, in your own words. No time is promised here until you give a real one</Pending>
              </p>
              {mock && <p className="n-note" role="status">Mockup mode: nothing was sent.</p>}
              {CALENDLY_URL ? <p><a className="n-link" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a time to talk</a></p> : null}
              <p><Pending>NICK: Calendly link: set VITE_CALENDLY_URL to your real booking link and it shows here and on the contact page</Pending></p>
              {notLicensed && <p className="n-notice" role="status">Nick is not licensed in {stateName}. Call us and we will point you to the right person.</p>}
              <Stock slot="people-handoff" kind="tile" className="n-stock--inline" sizes="(min-width: 700px) 640px, 100vw" />
              <h3 className="n-flow__h3">What happens next</h3>
              <ol className="n-steps">
                <li><strong>A short call.</strong> You tell Nick what you want. He listens.</li>
                <li><strong>A plan.</strong> You look at your options together.</li>
                <li><strong>Your choice.</strong> You decide whether to go further. A pre-approval, if you want one, is a lender&apos;s review of your information and is not a commitment to lend.</li>
              </ol>
              <p style={{ marginTop: 24 }}><Link className="n-link" to="/">Back to the home page</Link></p>
            </div>
          )}
          </div>
          {!done && <p className="n-flow__call">Prefer to talk? Call <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>. Not a commitment to lend.</p>}
        </div>
      </section>
    </Page>
  );
}
