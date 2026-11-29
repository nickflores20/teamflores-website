// Home hero: a big, plain headline and the Get started card on the left, Nick front and center on the right (his headshot in a circle with a
// thin gold ring), over a warm golden-hour photo of a Las Vegas valley neighborhood under a light cream overlay. Then the trust bar.
// Nothing here moves on its own. The goal and state chosen in the card carry into /get-started (query string); the form is a plain GET
// form, so it works without script too. No state is chosen until the visitor picks one.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { OFFICER, COMPANY, SHOW_HEADSHOT, ZILLOW_PROFILE, NMLS_PERSON_URL } from '../config/site';
import { nickStateCodes } from '../content/states';
import { stateLink } from '../content/state-info';
import { ZILLOW } from '../content/reviews';
import { HERO_SIZES } from './stock';
import StateOptions, { nameOf } from './StateOptions';
import { Icon } from './icons';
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

// Each chip carries the goal chosen in the card, so the state page (and its Get started button) keeps it.
const Chips = ({ goal }) => (
  <ul className="n-chips" aria-label="States where Nick Flores is licensed">
    {nickStateCodes().map((c) => (stateLink(c) ? <li key={c}><Link className="n-chip" to={`${stateLink(c)}?goal=${goal}`}>{nameOf(c)}</Link></li> : null))}
  </ul>
);

// The dusk neighborhood photo (sunset over the mountains), on screens 900px and wider only. Phones get a warm sunset-to-cream gradient instead and download nothing, so the
// headline is the first big thing on screen. The preload in src/lib/seo.js carries the same media rule.
// The home at golden hour (an illustration made with Google Gemini, ASSETS.md; never shown as a real home, client or sale).
const GOLDEN = [800, 1365];
const HeroPhoto = () => (
  <picture className="n-home__bg">
    <source media="(max-width: 899px)" srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" />
    <source type="image/avif" srcSet={GOLDEN.map((w) => `/stock/ai-residential-home-bg-${w}.avif ${w}w`).join(', ')} sizes={HERO_SIZES} />
    <source type="image/webp" srcSet={GOLDEN.map((w) => `/stock/ai-residential-home-bg-${w}.webp ${w}w`).join(', ')} sizes={HERO_SIZES} />
    <img src="/stock/ai-residential-home-bg-1365.webp" alt="" width="1365" height="768" loading="eager" decoding="async" fetchPriority="high" />
  </picture>
);

// Nick, large: the 336px headshot shown at up to 280px on desktop: never enlarged at standard pixel density (a sharper retina view needs a larger original), in a circle with a thin gold ring.
const NickPortrait = () => (
  <figure className="n-nick">
    <div className="n-nick__ring">
      <picture>
        <source type="image/avif" srcSet="/brand_assets/nick-336.avif" />
        <source type="image/webp" srcSet="/brand_assets/nick-336.webp" />
        <img src="/brand_assets/nick-336.webp" alt={`${OFFICER.name}, ${OFFICER.title} at ${COMPANY.name}`} width="280" height="280" loading="eager" decoding="async" />
      </picture>
    </div>
    <figcaption>
      <span className="n-nick__n">{OFFICER.name}</span>
      <span className="n-nick__m">{OFFICER.title}, {COMPANY.name}<br />NMLS #{OFFICER.nmls}</span>
      <a className="n-link n-nick__p" href={OFFICER.phoneHref}><Icon name="phone" size="sm" />{OFFICER.phoneDisplay}</a>
    </figcaption>
  </figure>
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
    <header className="n-home n-home--warm">
      <HeroPhoto />
      <div className="n-wrap n-home__grid">
        <div className="n-home__text">
          <h1>Home loans, <span className="n-home__hl">explained plainly.</span></h1>
          <p className="n-home__lead">Licensed in {licensedList()}.</p>
          <GetStartedCard goal={goal} setGoal={setGoal} />
          <Chips goal={goal} />
        </div>
        {SHOW_HEADSHOT && <NickPortrait />}
      </div>
      <div className="n-wrap n-home__foot">
        <TrustRow />
        {children}
      </div>
    </header>
  );
}
