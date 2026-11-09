// Home hero: text, the floating "Get started" card and state chips on the left; a photo composition on the right (the house, two smaller
// people photos overlapping its lower edge, and the "Your loan officer" card). Then a trust row and one selected review.
// The goal and state chosen in the card carry into /get-started (query string); the form is a plain GET form, so it works without script too.
// The H1 is one static sentence. The state name in it cycles for sighted visitors only (aria-hidden): after load, not under reduced motion,
// two loops, paused on hover and focus. No photo is ever captioned as a real place or put next to reviews or in Meet Nick.
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { OFFICER, COMPANY, SHOW_HEADSHOT, ZILLOW_PROFILE } from '../config/site';
import { HERO_PHOTOS } from '../config/hero-photos';
import { nickStateCodes } from '../content/states';
import { stateLink } from '../content/state-info';
import { ZILLOW, READ_ON, formatDate } from '../content/reviews';
import { Stock, hasStock } from './stock';
import StateOptions, { nameOf } from './StateOptions';
import { Icon } from './icons';
import Stars from './Stars';
import { GuessLine, NickNotice } from './GuessNote';
import { useGeoState } from '../lib/useGeoState';

export const HERO_GOALS = [
  { v: 'buy', label: 'Buying' },
  { v: 'refinance', label: 'Refinancing' },
  { v: 'equity', label: 'Equity' },
];

const TICK = 2500;
const LOOPS = 2;

// The word in the headline. Static text "your state" is always in the page; the cycling word sits on top of it and is aria-hidden.
function CycleWord({ paused }) {
  const names = nickStateCodes().map(nameOf).filter(Boolean);
  const [i, setI] = useState(-1);
  const pausedRef = useRef(paused);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => {
    if (!names.length || !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let ticks = 0;
    const id = setInterval(() => {
      if (pausedRef.current) return;
      ticks += 1;
      if (ticks > names.length * LOOPS) { clearInterval(id); setI(-1); return; }
      setI((ticks - 1) % names.length);
    }, TICK);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- names come from a constant list
  }, []);
  const cycling = i >= 0;
  return (
    <span className="n-cycle">
      <span className={cycling ? 'n-sr' : undefined}>your state</span>
      {cycling && <span className="n-cycle__word" aria-hidden="true" key={i}>{names[i]}</span>}
    </span>
  );
}

function GetStartedCard() {
  const nav = useNavigate();
  const [goal, setGoal] = useState('buy');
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

const Chips = () => (
  <ul className="n-chips" aria-label="States where Nick Flores is licensed">
    {nickStateCodes().map((c) => (stateLink(c) ? <li key={c}><Link className="n-chip" to={stateLink(c)}>{nameOf(c)}</Link></li> : null))}
  </ul>
);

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
        <Stars value={ZILLOW.rating} source="Zillow" />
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
  const [paused, setPaused] = useState(false);
  const photo = hasStock(HERO_PHOTOS.main, 'hero');
  const smalls = HERO_PHOTOS.small.filter((s) => hasStock(s, 'square'));
  return (
    <header className={`n-home${photo ? ' n-home--photo' : ''}`}>
      <div className="n-wrap n-home__grid">
        <div
          className="n-home__text"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <h1>
            <span className="n-h1__l">Home loans in</span>{' '}
            <span className="n-h1__l"><CycleWord paused={paused} />,</span>{' '}
            <span className="n-h1__l">explained plainly.</span>
          </h1>
          <p className="n-home__lead">Pick your state and a goal. Nick Flores takes it from there.</p>
          <GetStartedCard />
          <Chips />
        </div>
        {(photo || SHOW_HEADSHOT) && (
          <div className="n-home__media">
            {photo && <Stock slot={HERO_PHOTOS.main} kind="hero" eager fetchHigh className="n-home__main" sizes="(min-width: 1024px) 50vw, 100vw" />}
            {smalls.map((slot, k) => <Stock key={slot} slot={slot} kind="square" className={`n-home__small n-home__small--${k}`} sizes="220px" />)}
            {SHOW_HEADSHOT && <Officer />}
          </div>
        )}
      </div>
      <div className="n-wrap n-home__foot">
        <TrustRow />
        {children}
      </div>
    </header>
  );
}
