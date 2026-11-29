// Home hero (round 6, 2026-11-28): white. Left: the headline and the Get started form. Right: Nick's headshot in one large rounded
// rectangle (300px, from the 336px source, never enlarged), his name and title, phone, and the Zillow rating under it. Nothing moves.
// The goal and state chosen in the form carry into /get-started (query string); the form is a plain GET form, so it works without script.
// No state is chosen until the visitor picks one.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OFFICER, COMPANY, ZILLOW_PROFILE } from '../config/site';
import { ZILLOW } from '../content/reviews';
import StateOptions from './StateOptions';
import Stars from './Stars';
import { GuessLine, NickNotice } from './GuessNote';
import { useGeoState } from '../lib/useGeoState';

export const HERO_GOALS = [
  { v: 'buy', label: 'Buying' },
  { v: 'refinance', label: 'Refinancing' },
  { v: 'equity', label: 'Equity' },
];

function GetStartedCard({ goal, setGoal }) {
  const nav = useNavigate();
  const [state, setState] = useState('');
  const { guess, pick } = useGeoState(state, setState);
  const go = (e) => {
    e.preventDefault();
    const q = new URLSearchParams({ goal });
    if (state) q.set('state', state);
    nav(`/get-started?${q.toString()}`);
  };
  return (
    <form className="n-gs" action="/get-started" method="get" onSubmit={go} aria-labelledby="gs-card-h">
      <span id="gs-card-h" className="n-sr">Get started</span>
      <fieldset className="n-seg">
        <legend className="n-sr">What do you want to do?</legend>
        {HERO_GOALS.map((g) => (
          <label key={g.v}>
            <input type="radio" name="goal" value={g.v} checked={goal === g.v} onChange={() => setGoal(g.v)} />
            <span>{g.label}</span>
          </label>
        ))}
      </fieldset>
      <div className="n-gs__row">
        <div>
          <div className="n-gs__lab">
            <label className="n-label" htmlFor="gs-card-state">Which state is the home in?</label>
            <GuessLine guess={guess} selectId="gs-card-state" />
          </div>
          <select id="gs-card-state" name="state" className="n-field" value={state} onChange={(e) => { pick(); setState(e.target.value); }}>
            <StateOptions />
          </select>
        </div>
        <button type="submit" className="n-btn n-btn--primary">Get started</button>
      </div>
      <NickNotice value={state} />
      <p className="n-gs__fine">A few short questions. No Social Security number. Not a commitment to lend.</p>
    </form>
  );
}

// Nick, large: the 336px headshot shown at 300px (never enlarged past the source), no frame or shadow.
const NickHero = () => (
  <figure className="r-nick">
    <picture>
      <source type="image/avif" srcSet="/brand_assets/nick-336.avif" />
      <source type="image/webp" srcSet="/brand_assets/nick-336.webp" />
      <img src="/brand_assets/nick-336.webp" alt={`${OFFICER.name}, ${OFFICER.title} at ${COMPANY.name}`} width="300" height="379" loading="eager" decoding="async" {...{ fetchpriority: 'high' }} />
    </picture>
    <figcaption>
      <span className="r-nick__name">{OFFICER.name}, {OFFICER.title}, {COMPANY.name}</span>
      <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>
      <a className="r-nick__rating" href={ZILLOW_PROFILE} target="_blank" rel="noopener noreferrer">
        <Stars value={ZILLOW.rating} source="Zillow" />
        <span>{ZILLOW.rating} on Zillow ({ZILLOW.count} reviews)</span>
      </a>
    </figcaption>
  </figure>
);

export default function Hero({ children }) {
  const [goal, setGoal] = useState('buy');
  return (
    <header className="n-home r-hero">
      <div className="n-wrap r-hero__grid">
        <div className="r-hero__text">
          <h1>Home loans, explained plainly.</h1>
          <GetStartedCard goal={goal} setGoal={setGoal} />
        </div>
        <NickHero />
      </div>
      {children}
    </header>
  );
}
