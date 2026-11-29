// Home hero (design reset, 2026-11-28): white. Left: the headline, one line, the Get started form. Right: three rounded photo tiles that
// overlap a little (an illustrated home, a kitchen, two people holding a key; none is a real client, home or sale). No background photo.
// Nothing here moves on its own. The goal and state chosen in the form carry into /get-started (query string); the form is a plain GET
// form, so it works without script too. No state is chosen until the visitor picks one.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { OFFICER, ZILLOW_PROFILE, NMLS_PERSON_URL } from '../config/site';
import { nickStateCodes } from '../content/states';
import { ZILLOW } from '../content/reviews';
import { Stock } from './stock';
import StateOptions, { nameOf } from './StateOptions';
import Stars from './Stars';
import { GuessLine, NickNotice } from './GuessNote';
import { useGeoState } from '../lib/useGeoState';
import { Pending } from './Noir';

// "Arizona, California, ... and Washington": Nick's licensed states, from the data (never typed into copy), in alphabetical order.
const licensedList = () => {
  const names = nickStateCodes().map(nameOf).sort();
  return names.length > 1 ? `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}` : names.join('');
};

export const HERO_GOALS = [
  { v: 'buy', label: 'Buying' },
  { v: 'refinance', label: 'Refinancing' },
  { v: 'equity', label: 'Equity' },
];

// Nick's experience, from his own LinkedIn About ("more than 25 years"). FACTS.md asks for his confirmation of any years.
export const YEARS_LINE = '25+ years in mortgage lending';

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

// Three photo tiles, a little overlapped. The first is the largest and loads first.
const HeroTiles = () => (
  <div className="r-tiles">
    <Stock slot="home-keys" kind="portrait" className="r-tile r-tile--a" eager fetchHigh sizes="(min-width: 900px) 300px, 46vw" />
    <Stock slot="ai-residential-home" kind="portrait" className="r-tile r-tile--b" eager sizes="(min-width: 900px) 220px, 34vw" sharp={1} />
    <Stock slot="kitchen" kind="square" className="r-tile r-tile--c" eager sizes="(min-width: 900px) 200px, 30vw" />
  </div>
);

export function TrustRow() {
  const n = nickStateCodes().length;
  return (
    <ul className="n-trust" aria-label="Credentials">
      <li>
        <div className="n-trust__r"><Stars value={ZILLOW.rating} source="Zillow" /><strong>{ZILLOW.rating} on Zillow</strong></div>
        <span>{ZILLOW.count} reviews. <a className="n-link" href={ZILLOW_PROFILE} target="_blank" rel="noopener noreferrer">Zillow profile</a></span>
      </li>
      <li>
        <strong>NMLS #{OFFICER.nmls}</strong>
        <span><a className="n-link" href={NMLS_PERSON_URL} target="_blank" rel="noopener noreferrer">NMLS Consumer Access</a></span>
      </li>
      {n > 0 && (
        <li>
          <strong>Licensed in {n} states</strong>
          <span><Link className="n-link" to="/where-we-lend">See the states</Link></span>
        </li>
      )}
      <li>
        <strong>{YEARS_LINE}</strong>
        <span><Link className="n-link" to="/about">About Nick</Link> <Pending>NICK: confirm the years (from your LinkedIn: more than 25 years). FACTS.md asks you to confirm any years</Pending></span>
      </li>
    </ul>
  );
}

export default function Hero({ children }) {
  const [goal, setGoal] = useState('buy');
  return (
    <header className="n-home r-hero">
      <div className="n-wrap r-hero__grid">
        <div className="r-hero__text">
          <h1>Home loans, explained plainly.</h1>
          <p className="n-home__lead">Licensed in {licensedList()}.</p>
          <GetStartedCard goal={goal} setGoal={setGoal} />
        </div>
        <HeroTiles />
      </div>
      {children}
    </header>
  );
}
