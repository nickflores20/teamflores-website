// Home hero: a full-width warm band. Headline and the floating "Get started" card on the left, a house photo bleeding off the right edge
// with a "Your loan officer" card on it, then a trust row. The goal and state chosen in the card carry into /get-started (query string),
// and the form is a plain GET form, so it works without script too. No photo is ever captioned as a real place or put next to reviews.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { OFFICER, COMPANY, SHOW_HEADSHOT, ZILLOW_PROFILE } from '../config/site';
import { nickStateCodes } from '../content/states';
import { ZILLOW, READ_ON, formatDate } from '../content/reviews';
import { Stock, hasStock } from './stock';
import StateOptions from './StateOptions';
import { Icon } from './icons';

export const HERO_GOALS = [
  { v: 'buy', label: 'Buying' },
  { v: 'refinance', label: 'Refinancing' },
  { v: 'equity', label: 'Equity' },
];

function GetStartedCard() {
  const nav = useNavigate();
  const [goal, setGoal] = useState('buy');
  const [state, setState] = useState('');
  const go = (e) => {
    e.preventDefault();
    const q = new URLSearchParams({ goal });
    if (state) q.set('state', state);
    nav(`/get-started?${q.toString()}`);
  };
  return (
    <form className="n-gs" action="/get-started" method="get" onSubmit={go} aria-labelledby="gs-card-h">
      <h2 id="gs-card-h" className="n-gs__h">Get started</h2>
      <fieldset className="n-seg">
        <legend className="n-sr">What do you want to do?</legend>
        {HERO_GOALS.map((g) => (
          <label key={g.v}>
            <input type="radio" name="goal" value={g.v} checked={goal === g.v} onChange={() => setGoal(g.v)} />
            <span>{g.label}</span>
          </label>
        ))}
      </fieldset>
      <label className="n-label" htmlFor="gs-card-state">Which state is the home in?</label>
      <select id="gs-card-state" name="state" className="n-field" value={state} onChange={(e) => setState(e.target.value)}>
        <StateOptions />
      </select>
      <button type="submit" className="n-btn n-btn--primary">Get started</button>
      <p className="n-gs__fine">A few short questions. No Social Security number. Not a commitment to lend.</p>
    </form>
  );
}

const Officer = () => (
  <aside className="n-officer" aria-label="Your loan officer">
    <picture>
      <source type="image/avif" srcSet="/brand_assets/nick-224.avif" />
      <source type="image/webp" srcSet="/brand_assets/nick-224.webp" />
      <img src="/brand_assets/nick-224.webp" alt={`${OFFICER.name}, ${OFFICER.title}`} width="80" height="101" decoding="async" />
    </picture>
    <div>
      <p className="n-officer__k">Your loan officer</p>
      <p className="n-officer__n">{OFFICER.name}</p>
      <p className="n-officer__m">NMLS #{OFFICER.nmls}</p>
      <a className="n-link" href={OFFICER.phoneHref}><Icon name="phone" size="sm" />{OFFICER.phoneDisplay}</a>
    </div>
  </aside>
);

export function TrustRow() {
  const n = nickStateCodes().length;
  return (
    <ul className="n-trust" aria-label="Credentials">
      <li>
        <strong>{ZILLOW.rating} out of 5</strong>
        <span>on Zillow, all {ZILLOW.count} reviews, read {formatDate(READ_ON)}. <a className="n-link" href={ZILLOW_PROFILE} target="_blank" rel="noopener noreferrer">Zillow profile</a></span>
      </li>
      <li>
        <strong>NMLS #{OFFICER.nmls}</strong>
        <span><a className="n-link" href="https://www.nmlsconsumeraccess.org" target="_blank" rel="noopener noreferrer">Look Nick up</a> on NMLS Consumer Access</span>
      </li>
      {n > 0 && (
        <li>
          <strong>Licensed in {n} states</strong>
          <span><Link className="n-link" to="/where-we-lend">See the states</Link></span>
        </li>
      )}
      <li className="n-trust__logo">
        <img src="/brand_assets/sunnyhill-logo-current.webp" alt={COMPANY.name} width="160" height="50" loading="lazy" decoding="async" />
        <span>{COMPANY.legalName}, NMLS #{COMPANY.nmls}</span>
      </li>
    </ul>
  );
}

export default function Hero({ children }) {
  const photo = hasStock('hero', 'hero');
  return (
    <header className={`n-home${photo ? ' n-home--photo' : ''}`}>
      <div className="n-home__text">
        <h1>Home loans in your state, explained plainly.</h1>
        <p className="n-home__lead">Nick Flores helps people buy or refinance a home. Pick your state and a goal, and he will take it from there.</p>
        <GetStartedCard />
      </div>
      {photo && (
        <div className="n-home__media">
          <Stock slot="hero" kind="hero" eager fetchHigh />
          {SHOW_HEADSHOT && <Officer />}
        </div>
      )}
      {!photo && SHOW_HEADSHOT && <div className="n-home__media n-home__media--bare"><Officer /></div>}
      <div className="n-home__foot">
        <TrustRow />
        {children}
      </div>
    </header>
  );
}
