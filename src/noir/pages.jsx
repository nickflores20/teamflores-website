// Page components. Every page is wrapped in <Page> (banner, top bar, footer with the contact block, sticky bar).
// Structure differs section to section on purpose (DESIGN.md): statement, link list, numbered prose, one large review.
import { Fragment, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Page, {
  useMounted,
  Pending, Ext, rich, PageHero, NickCard, ContactBlock, PhotoSlot, ReviewAggregate, ReviewList, LoanReviews, Band,
  visibleReviews, ZILLOW, READ_ON, formatDate, nickStateLinks, Eyebrow,
} from './Noir';
import LeadForm from '../components/LeadForm';
import { APPROACH, OFFICER, COMPANY, LEGAL_NAME, NMLS_PERSON_URL, NICK_LICENSES, TEXAS_NOTICE, TEXAS_NOTICE_URL, NMLS_CONSUMER_ACCESS, ZILLOW_PROFILE, FOOTER_DISCLOSURE, EHO_STATEMENT, SHOW_HEADSHOT, CALENDLY_URL, CTAS } from '../config/site';
import { ctaUrl } from '../lib/cta';
import { StepList } from './visuals';
import UsMap from './UsMap';
import Tabs from './Tabs';
import Hero from './Hero';
import MiniMap from './MiniMap';
import StateArt from './StateArt';
import OfficeCard from './OfficeCard';
import StateOptions from './StateOptions';
import { GuessLine, NickNotice } from './GuessNote';
import { useGeoState } from '../lib/useGeoState';
import { useGeo } from '../lib/useGeo';
import { nearPage } from '../content/geo-near';
import { CITY_PAGES, NV_CITY_PHOTO, cityPath, cityGrid } from '../content/city-pages';
import { Stock, PAGE_STOCK } from './stock';
import { Icon, PAGE_ICON } from './icons';
import { ARTICLES, DRAFT_PAGES } from '../content/articles';
import { BANKRATE_PAGE, BANKRATE } from '../content/reviews';
import { stateName, nickStateCodes, companyOnlyStateCodes, temporaryStateCodes, isTemporary, temporaryText } from '../content/states';
import { STATE_INFO } from '../content/state-info';
import { FAQS, stateFaqs } from '../content/faqs';
import { LeyLineBanner } from './LeyLine';
import { RelatedArticles } from './Related';
import { LOAN_ARTICLES, LEARN, learnPath } from '../content/learn';

// Short sourced answers (src/content/faqs.js), always open. The FAQPage schema is built from the same list, so it only holds what is shown here.
export function QuickAnswers({ items }) {
  if (!items || !items.length) return null;
  return (
    <section className="n-qa" aria-labelledby="h-qa">
      <Eyebrow>Good to know</Eyebrow>
      <h2 id="h-qa">Common questions</h2>
      <dl>
        {items.map((f) => (
          <div key={f.q} className="n-qa__item">
            <dt>{f.q}</dt>
            <dd>{rich(f.a)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// Two-column list of links: a title and one line each. No cards, no arrows.
const Links = ({ items }) => (
  <ul className="n-links2">
    {items.map((r) => (
      <li key={r.to}>
        <Link to={r.to}>
          <span className="t"><Icon name={PAGE_ICON[r.to] || 'file'} size="md" className="n-i--accent" />{r.title}</span>
          <span className="d">{r.text}</span>
        </Link>
      </li>
    ))}
  </ul>
);

const Blocks = ({ blocks, steps = false }) => blocks.map((b, i) => {
  if (typeof b === 'string') return <p key={i}>{rich(b)}</p>;
  if (b.list && steps) return <StepList key={i} items={b.list} render={(x) => rich(x)} />;
  if (b.list) return <ul key={i} className="n-list">{b.list.map((x, j) => <li key={j}>{rich(x)}</li>)}</ul>;
  return null;
});


// The closing band's form: a state dropdown (suggested from the visitor's approximate region after load) and Get started.
function CtaStart() {
  const nav = useNavigate();
  const [state, setState] = useState('');
  const { guess, pick } = useGeoState(state, setState);
  const go = (e) => { e.preventDefault(); nav(state ? `/get-started?state=${state}` : '/get-started'); };
  return (
    <form className="n-ctaform" action="/get-started" method="get" onSubmit={go}>
      <div className="n-gs__lab">
        <label className="n-label" htmlFor="cta-state">Which state is the home in?</label>
        <GuessLine guess={guess} selectId="cta-state" />
      </div>
      <div className="n-ctaform__row">
        <select id="cta-state" name="state" className="n-field" value={state} onChange={(e) => { pick(); setState(e.target.value); }}>
          <StateOptions />
        </select>
        <button type="submit" className="n-btn n-btn--primary">Get started</button>
      </div>
      <NickNotice value={state} />
      <p className="n-ctaform__call">Prefer to talk? <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a></p>
    </form>
  );
}

// About: the states come from states.js (the same list as the map, Where we lend and the footer), never typed here.
function AboutLicenses() {
  const codes = nickStateLinks();
  const n = codes.length;
  if (!n) {
    return <p>No state is listed yet. Look Nick up by NMLS ID {OFFICER.nmls} on <Ext href={NMLS_CONSUMER_ACCESS}>NMLS Consumer Access</Ext>.</p>;
  }
  return (
    <>
      <p>
        Nick is licensed in {n === 1 ? 'one state' : `${n} states`}:{' '}
        {codes.map(([to, label], i) => <Fragment key={to}>{i > 0 && (i === n - 1 ? ', and ' : ', ')}<Link className="n-link" to={to}>{label}</Link></Fragment>)}.{' '}
        {temporaryStateCodes().map((c) => <Fragment key={c}>{temporaryText(c)}{' '}</Fragment>)}
        A loan officer can only help with a home in a state where they are licensed. See <Link className="n-link" to="/where-we-lend">where Nick lends</Link> for the map.
      </p>
      <p>You can verify every license yourself on <Ext href={NMLS_CONSUMER_ACCESS}>NMLS Consumer Access</Ext> by searching NMLS ID {OFFICER.nmls}.</p>
    </>
  );
}

// ───────────────────────── Home ─────────────────────────
// Order: hero, path chooser, "which loan fits" tables, calculators, reviews, meet Nick. Then the footer (in <Page>).
const ALSO = [
  ['/va-loans', 'VA loans'], ['/first-time-buyer', 'First-time buyers'], ['/down-payment-help', 'Down payment help'], ['/mortgage-calculator', 'Calculators'],
];

// Four steps joined by a line that draws as each step comes into view. No day counts.
const HOW = [
  { t: 'Talk to Nick', d: 'A short call or a message. You tell Nick what you want.' },
  { t: 'Pre-approval', d: "A pre-approval is a lender's review of your information. It is not a commitment to lend." },
  { t: 'Find your home', d: 'You work with your real estate agent. Nick stays in touch with both of you.' },
  { t: 'Close', d: 'Underwriting reviews your file. Then you sign and close.' },
];
// How it works: an autoplay loop. The four steps light up in turn (4 seconds each), the line between them fills, and the card beside them crossfades
// through four scenes drawn in code: a chat with typing dots, a list of papers with checkmarks, a house outline drawing itself, a key sliding in.
// No numbers, no dates, no day counts. It loops forever, but only while the ambient manager lets it (on screen, not paused, no reduced motion);
// it holds still on hover and focus; a click selects a step and holds for 12 seconds; the arrow keys work. Under reduced motion it shows step 1 and
// the steps as plain text (a click still selects one). Nothing here scrolls or sticks.
const HOLD_MS = 12000;



function HowSection() {
  const root = useRef(null);
  const list = useRef(null);
  const timer = useRef(0);
  const [step, setStep] = useState(0);
  // Steps change only when the visitor picks one: nothing plays by itself.
  const live = false;
  const [hold, setHold] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  const running = live && !hold && !still;
  const pick = (k) => {
    const next = (k + HOW.length) % HOW.length;
    setStep(next);
    setHold(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHold(false), HOLD_MS);
    const btn = list.current && list.current.querySelectorAll('button')[next];
    if (btn) btn.focus();
  };
  const onKey = (k) => (e) => {
    const keys = { ArrowDown: k + 1, ArrowRight: k + 1, ArrowUp: k - 1, ArrowLeft: k - 1, Home: 0, End: HOW.length - 1 };
    if (e.key in keys) { e.preventDefault(); pick(keys[e.key]); }
  };
  return (
    <div
      className="n-wrap n-how6"
      ref={root}
      data-running={running ? '1' : '0'}
      onMouseEnter={() => setStill(true)}
      onMouseLeave={() => setStill(false)}
      onFocus={() => setStill(true)}
      onBlur={() => setStill(false)}
    >
      <div className="n-how6__side">
        <Eyebrow>Four steps</Eyebrow>
        <h2 id="h-how">How does it work?</h2>
        <p>Four steps, in order. Nick tells you what he needs before he needs it.</p>
        <figure className="n-how6__photo">
          <Stock slot="how-couple" kind="tile" sizes="(min-width: 900px) 620px, 100vw" />
        </figure>
      </div>
      <ol className="n-how6__steps" ref={list}>
        {HOW.map((h, k) => (
          <li key={h.t} className={k === step ? 'is-on' : k < step ? 'is-done' : ''}>
            <h3><button type="button" className="n-how6__btn" aria-current={k === step ? 'step' : undefined} onClick={() => pick(k)} onKeyDown={onKey(k)}><span className="n-how6__n" aria-hidden="true">{k + 1}</span>{h.t}</button></h3>
            <p>{h.d}</p>
            <span className="n-how6__bar" aria-hidden="true" />
          </li>
        ))}
      </ol>
    </div>
  );
}

// Every cell is plain words from the matching page, or carries the same [[VERIFY]] tag that page does.
const FIT_LOANS = {
  caption: 'FHA, VA and conventional loans side by side',
  cols: [
    { to: '/fha-loans', name: 'FHA loan', read: [['/fha-loans', 'FHA loans'], ['hudFha', 'HUD']] },
    { to: '/va-loans', name: 'VA loan', read: [['/va-loans', 'VA loans'], ['vaLoans', 'VA']] },
    { to: '/conventional-loans', name: 'Conventional loan', read: [['/conventional-loans', 'Conventional loans']] },
  ],
  rows: [
    ['Best for', [
      'A buyer who wants to compare a smaller down payment, or who is still building a credit history. It is not the right fit for everyone.',
      'Eligible veterans, active-duty service members, and certain surviving spouses. VA decides who qualifies.',
      'A buyer with steady income and a credit history they are comfortable with, who can plan for the down payment and costs. It is not the right fit for everyone.',
    ]],
    ['How it works', [
      'A bank or mortgage company makes the loan, and the Federal Housing Administration, part of HUD, insures it. The insurance protects the lender if a loan goes bad.',
      'A bank or mortgage company makes the loan, and the U.S. Department of Veterans Affairs backs it. It is a benefit earned through service.',
      'A private lender makes the loan, with no government guarantee or insurance. Many follow rules set by Fannie Mae and Freddie Mac. [[VERIFY: SUNNYHILL: confirm Fannie Mae and Freddie Mac wording and add their official links]]',
    ]],
    ['How you pay', [
      'Every FHA loan has mortgage insurance. Part is paid up front, and part is paid each month as part of your payment.',
      'There can be a one-time VA funding fee. Some borrowers do not pay it. There are also closing costs, like with any home loan.',
      'Often, if you put down a smaller amount, private mortgage insurance applies. With a larger down payment it may not. [[VERIFY: SUNNYHILL: current PMI rules and when it can be removed]]',
    ]],
  ],
};
const KEEP = '[[VERIFY: SUNNYHILL: confirm this plain-words description of keeping your current loan]]';
const FIT_CASH = {
  caption: 'Cash-out refinance and keeping your current loan side by side',
  cols: [
    { to: '/cash-out-refinance', name: 'Cash-out refinance', read: [['/cash-out-refinance', 'Cash-out refinance'], ['cfpbEstimate', 'CFPB: the Loan Estimate']] },
    { to: '/refinance', name: 'Keeping your current loan', read: [['/refinance', 'Refinancing']] },
  ],
  rows: [
    ['Best for', [
      'People who need cash for home repairs, to pay off other debt, or for another large cost. The reason matters, because your home secures the loan.',
      `Someone who does not need to borrow more, or who plans to sell or move before a refinance would pay back its costs. ${KEEP}`,
    ]],
    ['How it works', [
      'A new, larger loan pays off your current mortgage, and you keep the difference in cash. Your balance goes up by that amount.',
      `You keep the mortgage you have, on its current terms. ${KEEP}`,
    ]],
    ['How you pay', [
      'It has closing costs, like any mortgage. Your balance is larger, and a new term can restart the clock, so you may pay interest for longer.',
      `You keep making your current payment. ${KEEP}`,
    ]],
  ],
};

const ROW_ICON = { 'Best for': 'target', 'How it works': 'gear', 'How you pay': 'receipt' };

function FitTable({ data }) {
  return (
    <div className="n-tablewrap">
      <table className="n-table">
        <caption className="n-sr">{data.caption}</caption>
        <thead>
          <tr>
            <td />
            {data.cols.map((c) => <th scope="col" key={c.name}><Link to={c.to}>{c.name}</Link></th>)}
          </tr>
        </thead>
        <tbody>
          {data.rows.map(([label, cells]) => (
            <tr key={label}>
              <th scope="row"><Icon name={ROW_ICON[label]} size="sm" />{label}</th>
              {cells.map((t, i) => <td key={i} data-label={data.cols[i].name}>{rich(t)}</td>)}
            </tr>
          ))}
          <tr>
            <th scope="row"><Icon name="book" size="sm" />Read more</th>
            {data.cols.map((c) => (
              <td key={c.name} data-label={c.name}>
                {c.read.map(([to, l], i) => <Fragment key={to}>{i > 0 && ', '}{to.startsWith('/') ? <Link className="n-link" to={to}>{l}</Link> : <Ext href={to}>{l}</Ext>}</Fragment>)}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const MeetPhoto = () => (
  <picture>
    <source type="image/avif" srcSet="/brand_assets/nick-336.avif" />
    <source type="image/webp" srcSet="/brand_assets/nick-336.webp" />
    <img className="n-meet__photo" src="/brand_assets/nick-336.webp" alt={`${OFFICER.name}, ${OFFICER.title} at ${COMPANY.name}`} width="336" height="424" loading="lazy" decoding="async" />
  </picture>
);

// Under the map: one card per state Nick holds a license or Temporary Authority in: the skyline photo with the state name over a dark band at
// the bottom. The whole card is the link. License numbers stay on each state page and in the footer. Nothing moves.
function StateCards({ geo }) {
  const sorted = NICK_LICENSES.filter((l) => STATE_INFO[l.code]).slice().sort((a, b) => a.state.localeCompare(b.state));
  // After load only: the visitor's state first (the static page is A to Z for everyone).
  const cards = geo ? [...sorted.filter((l) => l.code === geo.state), ...sorted.filter((l) => l.code !== geo.state)] : sorted;
  return (
    <ul className="n-statecards" aria-label="States and licenses">
      {cards.map((l) => (
        <li key={l.code}>
          <Link to={`/states/${STATE_INFO[l.code].slug}`} className="n-statecard2">
            <Stock slot={STATE_SKY[l.code]} kind="tile" className="n-statecard2__img" sizes="(min-width: 1200px) 260px, (min-width: 600px) 33vw, 50vw" />
            <span className="n-statecard2__name">{l.state}<span className="n-sr"> home loans</span>{l.temporary && <span className="n-statecard2__ta">Temporary Authority</span>}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Two big cards under the trust row: buying, and refinancing or using equity. Plain words from the matching pages.
const PATHS = [
  { id: 'buy', tone: 'green', h: 'Buy a home', to: '/first-time-buyer', cta: 'See the steps to buy', bullets: [
    'The steps in order, and the questions worth asking early.',
    'FHA, VA, conventional and jumbo loans, compared in plain words.',
    'You work with your real estate agent. Nick stays in touch with both of you.',
  ] },
  { id: 'refi', tone: 'navy', h: 'Refinance or use your equity', to: '/refinance', cta: 'See refinancing', bullets: [
    'A new loan to replace your current one. When it makes sense and when it does not.',
    'A cash-out refinance borrows against your home. The risks come first.',
    'A refinance does not always lower your payment. Nick will not promise that it will.',
  ] },
];
// "Home loans for every goal": one card per loan page, each with its own short line (written, not cut from the page summary).
const LOAN_CARDS = [
  ['/fha-loans', 'FHA loans', 'A mortgage insured by the Federal Housing Administration.'],
  ['/va-loans', 'VA loans', 'A home loan backed by the U.S. Department of Veterans Affairs for eligible service members and veterans.'],
  ['/conventional-loans', 'Conventional loans', 'A mortgage with no government insurance, fixed or adjustable.'],
  ['/jumbo-loans', 'Jumbo loans', 'A mortgage for an amount above the usual loan limit.'],
  ['/first-time-buyer', 'First-time buyers', 'The steps in order, with the questions worth asking early.'],
  ['/cash-out-refinance', 'Cash-out refinance', 'A bigger new mortgage that pays you the difference in cash.'],
];

// "Popular near you": only when the visitor's city is near one of the city pages. After load, below the fold.
function NearYou({ geo }) {
  const near = geo && nearPage(geo.state, geo.city);
  if (!near || !STATE_INFO[geo.state]) return null;
  return (
    <p className="r-near">
      <strong>Popular near you:</strong>
      <Link className="n-link" to={near[0]}>{near[1]} home loans</Link>
      <Link className="n-link" to={`/states/${STATE_INFO[geo.state].slug}`}>{stateName(geo.state)} home loans</Link>
    </p>
  );
}

// "Get a rate quote": no rates on the site. One line, Get my quote (the intake) and Check Pricing (SunnyHill's pricing tool).
export function RateQuote({ slug = 'home' }) {
  return (
    <section className="n-section r-sec r-sec--line r-rq" aria-labelledby={`h-rq-${slug}`}>
      <div className="n-wrap r-rq__in">
        <div>
          <h2 id={`h-rq-${slug}`}>Get a rate quote</h2>
          <p>Rates change daily and depend on your scenario. Nick will send you real numbers.</p>
        </div>
        <p className="r-rq__actions">
          <Link className="r-btn r-btn--primary" to="/get-started" data-from={`rate-quote-${slug}`}>Get my quote</Link>
          <a className="r-btn r-btn--outline" href={ctaUrl('checkPricing', `rate-quote-${slug}`)} rel="noopener">Check Pricing</a>
        </p>
      </div>
    </section>
  );
}

export function Home() {
  const geo = useGeo();
  return (
    <Page>
      <Hero />

      <section className="n-section r-sec r-sec--gray" aria-labelledby="h-paths">
        <div className="n-wrap">
          <h2 id="h-paths" className="r-center">What do you want to do?</h2>
          <p className="r-approach r-center">{APPROACH} <Pending>SUNNYHILL: confirm the rate wording</Pending></p>
          <ul className="r-paths">
            {PATHS.map((c) => (
              <li key={c.id} className={`r-path r-path--${c.tone}`}>
                <h3>{c.h}</h3>
                <ul>{c.bullets.map((b) => <li key={b}><Icon name="check" size="sm" />{b}</li>)}</ul>
                <Link className="r-btn r-btn--onDark" to={c.to}>{c.cta}</Link>
              </li>
            ))}
          </ul>
          <p className="n-also r-center">Also see{' '}
            {ALSO.map(([to, label], i) => <Fragment key={to}>{i > 0 && ', '}<Link className="n-link" to={to}>{label}</Link></Fragment>)}.
          </p>
        </div>
      </section>

      <section className="n-section r-sec" aria-labelledby="h-goals">
        <div className="n-wrap">
          <h2 id="h-goals" className="r-center">Home loans for every goal.</h2>
          <ul className="r-loans">
            {LOAN_CARDS.map(([to, t, line]) => (
              <li key={to}>
                <Link to={to} className="r-loan">
                  <Icon name={PAGE_ICON[to] || 'file'} size="md" className="r-loan__ic" />
                  <strong>{t}</strong>
                  <span>{line}</span>
                  <span className="r-arrow" aria-hidden="true"><Icon name="arrow-right" size="sm" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RateQuote slug="home" />

      <section className="n-section r-sec r-sec--gray" aria-labelledby="h-fit">
        <div className="n-wrap">
          <div className="n-head2">
            <h2 id="h-fit">See the difference. Find your fit.</h2>
            <p className="n-note">Plain comparisons, not quotes. Each loan has its own page with the details and the official sources.</p>
          </div>
          <Tabs id="fit" label="Compare loans" tabs={[
            { id: 'loans', label: 'FHA, VA or conventional', content: <FitTable data={FIT_LOANS} /> },
            { id: 'cash', label: 'Cash-out or keep your loan', content: <FitTable data={FIT_CASH} /> },
          ]} />
        </div>
      </section>

      <section className="n-section r-sec" aria-labelledby="h-how">
        <HowSection />
      </section>

      <section className="n-section r-sec r-sec--gray" aria-labelledby="h-meet">
        <div className="n-wrap r-meet">
          <MeetPhoto />
          <div className="r-meet__text">
            <h2 id="h-meet">Meet Nick</h2>
            <p>
              Nick Flores is a {OFFICER.title} at {COMPANY.name}, working from Henderson and licensed in {nickStateCodes().length} states{temporaryStateCodes().length > 0 && <>, with Temporary Authority in {temporaryStateCodes().map(stateName).join(' and ')}</>}. He is
              committed to giving every client the highest level of service on a home loan, and he handles commercial financing too, through
              {' '}<Link className="n-link" to="/commercial-financing">LeyLine Lending</Link>.
            </p>
            <p>
              Nick&apos;s goal is to create lasting relationships with each of his clients so that he may continue providing excellent
              service for many years to come. <Link className="n-link" to="/about">More about Nick</Link>.
            </p>
            <blockquote className="n-motto">
              <p>&ldquo;You can&apos;t have a positive life with a negative mind.&rdquo;</p>
              <footer>A line Nick lives by. <Pending>NICK: confirm you want this line on the site. It is widely credited to Joyce Meyer, so it is shown as a line Nick lives by, not as his own words</Pending></footer>
            </blockquote>
            <p className="r-meet__fine">
              <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>,{' '}
              <a className="n-link" href={`mailto:${OFFICER.email}`}>{OFFICER.email}</a><br />
              Nick Flores, NMLS #{OFFICER.nmls}. {COMPANY.legalName}, NMLS #{COMPANY.nmls}.
            </p>
            <p><Link className="r-btn r-btn--primary" to="/get-started">Talk to Nick</Link></p>
          </div>
        </div>
      </section>

      <section className="n-section r-sec" aria-labelledby="h-rev">
        <div className="n-wrap">
          <h2 id="h-rev">What do clients say?</h2>
          <div style={{ marginTop: 16 }}><ReviewAggregate /></div>
          <div className="n-home-reviews"><ReviewList reviews={visibleReviews().slice(0, 3)} /></div>
          <p className="n-note" style={{ marginTop: 20 }}><Link className="n-link" to="/reviews">See more selected reviews</Link>.</p>
        </div>
      </section>

      <section className="n-section r-sec r-sec--line r-where" aria-labelledby="h-where">
        <div className="n-wrap">
          <h2 id="h-where">Where we lend</h2>
          <NearYou geo={geo} />
          <UsMap compact />
          <StateCards geo={geo} />
        </div>
      </section>

      <section className="n-section r-sec r-sec--gray" aria-labelledby="h-calc">
        <div className="n-wrap r-calc">
          <div>
            <h2 id="h-calc">Calculators</h2>
            <p>An educational estimate you run with your own numbers. It is not a rate quote, an offer, or a commitment to lend.</p>
          </div>
          <p><Link className="r-btn r-btn--outline" to="/mortgage-calculator">Open the mortgage calculator</Link></p>
        </div>
      </section>

      <section className="n-section r-sec r-start" aria-labelledby="h-cta">
        <div className="n-wrap r-start__in">
          <h2 id="h-cta">Start with your state.</h2>
          <p>A few short questions, and Nick follows up. Not a commitment to lend.</p>
          <CtaStart />
        </div>
      </section>
      {/* Below the residential content: the way to the commercial side (LeyLine Lending). */}
      <LeyLineBanner variant="home" />
    </Page>
  );
}

// ───────────────────────── Article (loan, buyer, refinance and local pages) ─────────────────────────
// One template: plain H1, one-line summary, Get started and phone, short sections, a "what you need" list,
// next steps, reviews that match the topic, related pages.
const STEPS_BUY = [
  '**Talk.** A short call or a message. You tell Nick what you want. He listens.',
  "**Get pre-approved.** A pre-approval is a lender's review of your information. It is not a commitment to lend.",
  '**Shop and make an offer.** You work with your real estate agent. Nick stays in touch with both of you.',
  '**Underwriting and closing.** Your file goes through underwriting. Nick tells you what he needs before he needs it.',
];
const STEPS_REFI = [
  '**Talk.** A short call or a message. You tell Nick what you want. He listens.',
  '**Plan.** We look at your numbers together and go over your options.',
  '**Apply.** The lender reviews your information and may order an appraisal.',
  '**Underwriting and closing.** Underwriting reviews your file. Then you sign and close.',
];
const REFI_SLUGS = ['refinance', 'cash-out-refinance'];
const bold = (t) => t.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>));

// A thin green line under the header that fills as a loan page is read. Browsers with scroll-driven animations do it in CSS; the rest get a
// passive scroll listener. Reduced motion shows no line at all.
function useReadBar() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const root = document.documentElement;
    root.dataset.read = '1';
    let off = () => {};
    if (!(window.CSS && CSS.supports('animation-timeline: scroll()'))) {
      const bar = document.querySelector('.n-readbar');
      const on = () => {
        const max = root.scrollHeight - window.innerHeight;
        if (bar) bar.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
      };
      window.addEventListener('scroll', on, { passive: true });
      on();
      off = () => window.removeEventListener('scroll', on);
    }
    return () => { delete root.dataset.read; off(); };
  }, []);
}

// The residential loan pages that carry the small LeyLine strip near the bottom.
// The loan pages (each loan option, refinancing and the Nevada loan pages) get the "Get a rate quote" section.
const RATE_QUOTE_PAGES = ['fha-loans', 'va-loans', 'conventional-loans', 'jumbo-loans', 'refinance', 'rate-and-term-refinance', 'va-refinance', 'cash-out-refinance', 'nevada-fha-loans', 'nevada-va-loans'];
const LOAN_PAGES = ['fha-loans', 'va-loans', 'conventional-loans', 'jumbo-loans', 'refinance', 'rate-and-term-refinance', 'va-refinance', 'cash-out-refinance',
  'first-time-buyer', 'buy-a-home', 'down-payment-help', 'nevada-fha-loans', 'nevada-va-loans', 'nevada-down-payment-help'];

export function ArticlePage({ slug, draft = false }) {
  useReadBar();
  // A link like /conventional-loans#fixed-or-adjustable scrolls to that question (answers are always open).
  useEffect(() => {
    const id = decodeURIComponent((window.location.hash || '').slice(1));
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'start' });
  }, [slug]);
  const a = draft ? DRAFT_PAGES[slug] : ARTICLES[slug];
  const [intro, ...rest] = a.sections;
  const fit = rest.find((s) => /(good fit|right fit|who is)/i.test(s.h));
  const need = rest.filter((s) => /documents/i.test(s.h));
  const faq = rest.filter((s) => s !== fit && !need.includes(s));
  const steps = REFI_SLUGS.includes(slug) ? STEPS_REFI : STEPS_BUY;
  return (
    <Page>
      <PageHero
        crumbs={a.crumbs || [{ label: 'Home', to: '/' }, { label: 'Draft' }]}
        h1={a.h1}
        lead={a.lead}
        slug={slug}
        startTo={a.start}
        photo={PAGE_STOCK[slug]}
        media={slug.startsWith('nevada-') ? <StateArt code="NV" /> : undefined}
        sky={NV_CITY_PHOTO[slug]}
      />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article">
          <article>
            <p className="n-byline">
              Written by Nick Flores, NMLS {OFFICER.nmls}.{' '}
              <Pending>NICK: reviewed by (name and role) and the date this page was last reviewed. Leave both off until a person has reviewed it</Pending>
            </p>
            {intro && (
              <>
                <Eyebrow>{(a.crumbs && a.crumbs[a.crumbs.length - 1].label) || 'Overview'}</Eyebrow>
                <h2>{intro.h}</h2>
                <Blocks blocks={intro.blocks} />
              </>
            )}
            {fit && (
              <div className="n-fit">
                <Eyebrow>Is it a fit</Eyebrow>
                <h2>Is this right for you?</h2>
                <Blocks blocks={fit.blocks} />
              </div>
            )}
            {need.map((s) => (
              <Fragment key={s.h}>
                <Eyebrow>Checklist</Eyebrow>
                <h2>What you need</h2>
                <Blocks blocks={s.blocks} />
              </Fragment>
            ))}
            {'localNotes' in a && (a.localNotes
              ? <><h2>Local notes from Nick</h2><Blocks blocks={[a.localNotes]} /></>
              : <p><Pending>NICK: local notes from Nick, in his own words (the section stays hidden until this is filled in)</Pending></p>)}
            <Eyebrow>How it works</Eyebrow>
            <h2>Next steps</h2>
            <StepList items={steps} render={bold} />
            <QuickAnswers items={FAQS[slug]} />
            {faq.length > 0 && (
              <>
                <Eyebrow>More detail</Eyebrow>
                <h2>{FAQS[slug] ? 'More questions' : 'Questions and answers'}</h2>
                {/* Answers are plain, always-visible text (no accordion), so readers and crawlers see every one. */}
                <div className="n-faq n-faq--open">
                  {faq.map((s) => (
                    <div key={s.h} id={s.id} className="n-faq__item">
                      <h3>{s.h}</h3>
                      <div className="n-faq__a"><Blocks blocks={s.blocks} steps={/steps/i.test(s.h)} /></div>
                    </div>
                  ))}
                </div>
              </>
            )}
            {a.disclaimer && <p className="n-note n-disclaimer">{a.disclaimer}</p>}
          </article>
          <aside className="n-aside" aria-label="Talk with Nick">
            <h3>Talk with Nick</h3>
            <p>Call directly at <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>, or start online.</p>
            <div className="n-stack">
              <Link className="n-link" to={a.start || '/get-started'}>Get started</Link>
            </div>
            <hr />
            <h3>About Nick</h3>
            <p>
              {OFFICER.name} is a {OFFICER.title} at {COMPANY.name} (NMLS #{OFFICER.nmls}). Nick&apos;s goal is to create lasting
              relationships with each of his clients so that he may continue providing excellent service for many years to come.
            </p>
            <p><Link className="n-link" to="/about">More about Nick</Link></p>
          </aside>
        </div>
      </section>
      {slug === 'henderson-mortgage-loan-officer' && (
        <section className="n-section n-bg-warm" aria-label="Nick's office">
          <div className="n-wrap"><OfficeCard /></div>
        </section>
      )}
      {a.reviews && <LoanReviews {...a.reviews} />}
      {a.related && (
        <section className="n-section n-section--rule" aria-labelledby="h-more">
          <div className="n-wrap">
            <Eyebrow>Keep reading</Eyebrow>
            <h2 id="h-more">Related loan options</h2>
            <Links items={a.related} />
          </div>
        </section>
      )}
      {(RATE_QUOTE_PAGES.includes(slug) || NV_CITY_PHOTO[slug]) && <RateQuote slug={slug} />}
      <RelatedArticles slugs={LOAN_ARTICLES[slug]} />
      {LOAN_PAGES.includes(slug) && <LeyLineBanner />}
      <Band slug={slug} />
    </Page>
  );
}

// ───────────────────────── About ─────────────────────────
export function About() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]} h1="About Nick Flores" lead={`${OFFICER.title} at ${COMPANY.name}, helping home buyers and homeowners in the states where he is licensed.`} slug="about" />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-withside">
          <div className="n-article" style={{ display: 'block', maxWidth: 720 }}>
            <h2>Who is Nick Flores?</h2>
            <p>
              Nick Flores is a {OFFICER.title} at {COMPANY.name}. His NMLS ID is {OFFICER.nmls}. His office is in Henderson, Nevada.{' '}
              <Pending>NICK: confirm the office and his exact title wording with SunnyHill compliance</Pending>
            </p>
            <p>
              Nick&apos;s goal is to create lasting relationships with each of his clients so that he may continue providing excellent
              service for many years to come.
            </p>
            <p>{APPROACH} <Pending>SUNNYHILL: confirm the rate wording</Pending></p>
            <p>
              Nick also handles commercial financing through <Link className="n-link" to="/commercial-financing">LeyLine Lending</Link>, the
              commercial finance division of {COMPANY.name}: commercial real estate, construction and data center projects.
            </p>
            <p><Pending>NICK: his background in his own words. No years of experience until he confirms them.</Pending></p>

            <h2>What does Nick help with?</h2>
            <p>The loan programs Nick works with, as his LinkedIn profile lists them:</p>
            <ul className="n-list">
              <li><Link className="n-link" to="/conventional-loans">Conventional loans</Link></li>
              <li><Link className="n-link" to="/fha-loans">FHA loans</Link></li>
              <li><Link className="n-link" to="/va-loans">VA loans</Link></li>
              <li><Link className="n-link" to="/jumbo-loans">Jumbo loans</Link></li>
              <li>Non-QM loans</li>
              <li><Link className="n-link" to="/buy-a-home">Purchase loans</Link></li>
              <li><Link className="n-link" to="/refinance">Refinance</Link></li>
              <li><Link className="n-link" to="/cash-out-refinance">Cash-out refinance</Link></li>
              <li>Investment property loans</li>
            </ul>
            <p><Pending>SUNNYHILL: confirm Non-QM and investment property loans are offered (their pages stay unpublished drafts until then)</Pending></p>

            <h2>Which loans does SunnyHill Financial offer?</h2>
            <p>SunnyHill Financial&apos;s own loan list names these, and each one has a plain guide on this site:</p>
            <ul className="n-list">
              <li><Link className="n-link" to="/fha-loans">FHA loans</Link> and <Link className="n-link" to="/va-loans">VA loans</Link>, the two programs Nick helps with most.</li>
              <li><Link className="n-link" to="/conventional-loans">Fixed-rate loans</Link> with 30, 20, 15 and 10 year terms.</li>
              <li><Link className="n-link" to="/conventional-loans#fixed-or-adjustable">Adjustable-rate loans</Link>: 10/6, 7/6 and 5/6. The first number is the years the rate stays fixed; after that it can change every 6 months.</li>
              <li><Link className="n-link" to="/jumbo-loans">Jumbo loans</Link>, fixed and adjustable, for loan amounts above the conforming limit.</li>
              <li><Link className="n-link" to="/refinance">Refinancing</Link>, including <Link className="n-link" to="/cash-out-refinance">cash-out refinance</Link>.</li>
            </ul>
            <p>
              This site does not post rates. Which loan fits depends on the home, your income and savings, and the lender&apos;s review, so Nick
              shows the choices side by side with your own numbers. <Pending>SUNNYHILL: confirm this product list is current (from sunnyhillfinancial.com/loan-types)</Pending>
            </p>

            <h2>Who is SunnyHill Financial?</h2>
            <p>
              {COMPANY.legalName} (NMLS #{COMPANY.nmls}) is a {COMPANY.kind}, not a direct lender. A broker arranges your loan with a lender
              and guides you through the application; the lender funds the loan and makes the final decision through underwriting. Its corporate
              office is at {COMPANY.address}, and its main line is <a className="n-link" href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>.
              Nick works from the Henderson office.
            </p>

            <h2>Where is Nick licensed?</h2>
            <AboutLicenses />
            <p>His licenses, from his NMLS record: {NICK_LICENSES.map((l) => l.label).join('; ')}. See <Link className="n-link" to="/disclosures-and-licenses">disclosures and licenses</Link> for the full list.</p>

            <h2>How does Nick work with real estate agents?</h2>
            <p>
              Many buyers come to Nick with an agent already. He works with the agent so everyone keeps the same timeline: what the lender
              needs, when the appraisal is ordered, and when the file is ready to close. If you do not have an agent yet, he can talk you through
              what to look for. <Pending>NICK: describe how you work with agents, in your own words</Pending>
            </p>

            <h2>What do clients say?</h2>
            <p>
              Nick&apos;s Zillow profile shows {ZILLOW.rating} out of 5 from {ZILLOW.count} reviews (read {formatDate(READ_ON)}). Read them
              on <Ext href={ZILLOW_PROFILE}>Zillow</Ext>, or see <Link className="n-link" to="/reviews">the reviews page</Link>.
            </p>

            <h2>How do I reach Nick?</h2>
            <ContactBlock />
            <p>Read the plain guides first if you like: <Link className="n-link" to="/first-time-buyer">buying your first home</Link>, <Link className="n-link" to="/states/nevada/henderson">Henderson home loans</Link> and <Link className="n-link" to="/states/nevada/las-vegas">Las Vegas home loans</Link>.</p>
            <PhotoSlot label="A client closing" note="A real photo from a closing, with the client's permission" />
          </div>
          {SHOW_HEADSHOT && <NickCard from="about-card" />}
        </div>
      </section>
      <section className="n-section n-bg-warm" aria-label="Nick's office">
        <div className="n-wrap"><OfficeCard /></div>
      </section>
      <Band slug="about" heading="Have a question for Nick?" />
    </Page>
  );
}

// ───────────────────────── Contact ─────────────────────────
export function Contact() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} h1="Contact Nick Flores" lead="Call, email, or send a short message. Nick will follow up." slug="contact" />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-split">
          <div className="n-split__head"><h2>How do I reach Nick?</h2></div>
          <div>
            <ContactBlock />
            <p>
              Please do not send your Social Security number, bank numbers, or other sensitive details by email or through the form.
              Nick will tell you how to share documents safely.
            </p>
            <p className="n-actions">
              <Link className="n-btn n-btn--primary" to="/get-started" data-from="contact-body">Get started</Link>
              <a className="n-btn n-btn--outline" href={OFFICER.phoneHref}>Call Nick</a>
              <a className="n-btn n-btn--outline" href={ctaUrl('checkPricing', 'contact-body')} target="_blank" rel="noopener noreferrer">{CTAS.checkPricing.label}</a>
            </p>
            <p className="n-note">Check Pricing opens SunnyHill Financial&apos;s pricing tool in a new tab. This site does not show rates. <Pending>COMPLIANCE: confirm the pricing tool is approved to link from this site</Pending></p>
          </div>
        </div>
      </section>
      <section className="n-section n-section--rule">
        <div className="n-wrap" style={{ maxWidth: 720 }}>
          <LeadForm page="contact" heading="Send a message" id="contact-form" />
          <h2 style={{ marginTop: 56, fontSize: '1.5rem' }}>What happens after I send a message?</h2>
          <p style={{ marginTop: 12 }}>
            Nick, or someone on his team at {COMPANY.name}, will call or write to you at the number or email you gave. You will get a confirmation
            email right away. {FOOTER_DISCLOSURE}{' '}
            <Pending>NICK: say who will contact the visitor and how soon, in your own words. No time is promised on this page until you give a real one</Pending>
          </p>
          {CALENDLY_URL ? <p><a className="n-link" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a time to talk</a></p> : null}
          <h2 style={{ marginTop: 56, fontSize: '1.5rem' }}>Where does Nick work?</h2>
          <p style={{ marginTop: 12 }}>
            Nick&apos;s office is in Henderson, Nevada, and he helps buyers and homeowners in the states where he is licensed: {nickStateLinks().map(([, l]) => l).join(', ')}.{temporaryStateCodes().map((c) => <Fragment key={c}>{' '}{temporaryText(c)}</Fragment>)}
            A loan officer can only help with a home in a state where they hold a license. See <Link className="n-link" to="/where-we-lend">where Nick lends</Link>.{' '}
            <Pending>NICK: say whether you meet clients by phone, email and video as well as at the office</Pending>
          </p>
          <h2 style={{ marginTop: 40, fontSize: '1.5rem' }}>What should I have ready for the first call?</h2>
          <p style={{ marginTop: 12 }}>You do not need documents for a first call. It helps to know:</p>
          <ul className="n-list">
            <li>Whether you are buying, refinancing or using your home&apos;s equity.</li>
            <li>The state, and the city or area, where the home is.</li>
            <li>A rough price range or loan amount, and when you hope to move.</li>
            <li>Whether you or your spouse served in the military, which matters for a <Link className="n-link" to="/va-loans">VA loan</Link>.</li>
          </ul>
          <p>When you are ready for paperwork, the <Link className="n-link" to="/tools/document-checklist">document checklist</Link> lists what lenders commonly ask for.</p>
          <h2 style={{ marginTop: 40, fontSize: '1.5rem' }}>How do I reach SunnyHill Financial?</h2>
          <p style={{ marginTop: 12 }}>
            {COMPANY.legalName} (NMLS #{COMPANY.nmls}) is a {COMPANY.kind}. Its corporate office is at {COMPANY.address}, and its main line
            is <a className="n-link" href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>. For your loan, call Nick directly at <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>.
          </p>
          <p><Pending>NICK: Calendly link: set VITE_CALENDLY_URL to your real booking link and it shows here and on the Get started done screen</Pending></p>
        </div>
      </section>
      <section className="n-section n-bg-warm" aria-label="Nick's office">
        <div className="n-wrap"><OfficeCard /></div>
      </section>
    </Page>
  );
}

// ───────────────────────── Reviews ─────────────────────────
export function Reviews() {
  const list = visibleReviews();
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Reviews' }]} h1="Reviews of Nick Flores" lead="Reviews from Zillow and Bankrate, each with its date and a link to where it was posted. Newest first." />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-withside">
          <div>
            <ReviewAggregate />
            <ReviewList reviews={list} />
          </div>
          <NickCard from="reviews-card" />
        </div>
      </section>
      <section className="n-section n-section--rule" aria-labelledby="h-about-reviews">
        <div className="n-wrap n-article" style={{ display: 'block' }}>
          <h2 id="h-about-reviews">What should I know about these reviews?</h2>
          <ul className="n-list">
            <li>These are selected reviews, not all of them. The full set is on <Ext href={ZILLOW.link}>Nick&apos;s Zillow profile</Ext>, where Zillow shows its own rating from all {ZILLOW.count} reviews.</li>
            <li>Bankrate lists {BANKRATE.count} reviews for SunnyHill Financial, the company. Only a review that names Nick is shown here. See the <Ext href={BANKRATE_PAGE}>Bankrate page</Ext>.</li>
            <li>Reviews that are about other loan officers are not used.</li>
            <li>Review text is copied exactly as the source shows it. Nothing is shortened or reworded.</li>
            <li>Reviews are opinions of the people who wrote them. They are not a promise of any result, rate, or approval.</li>
            <li><Pending>COMPLIANCE: approve showing third-party reviews, and check the Zillow and Bankrate terms for displaying them</Pending></li>
            <li><Pending>COMPLIANCE: ZILLOW REPLY: the public Zillow reply to the 2026-07-23 review needs a compliance review and likely an edit. It shares client file details and makes rate and superlative claims. It is not published here</Pending></li>
          </ul>
        </div>
      </section>
      <Band slug="reviews" />
    </Page>
  );
}

// ───────────────────────── Where we lend ─────────────────────────
export function WhereWeLend() {
  const nick = nickStateCodes();
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Where we lend' }]} h1="Where does Nick lend?" lead="A loan officer must be licensed in the state where the home is. Here is where Nick Flores and SunnyHill Financial are licensed." slug="where-we-lend" photo="aerial-golden" video="aerial-sunset" />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-withside">
        <div className="n-article" style={{ display: 'block' }}>
          <h2>Which states can Nick lend in?</h2>
          {nick.length > 0 ? (
            <p>
              Nick is licensed in {nick.length === 1 ? 'one state' : `${nick.length} states`}, the solid green ones on the map.
              {temporaryStateCodes().map((c) => <Fragment key={c}>{' '}{temporaryText(c)} It has the dotted outline on the map.</Fragment>)}{' '}
              {COMPANY.name} is licensed in more.
              Pick your state on the map, or in the list under it.
            </p>
          ) : (
            <p>
              No state is listed yet. A state appears here only after its license has been checked on <Ext href={NMLS_CONSUMER_ACCESS}>NMLS Consumer Access</Ext>.
            </p>
          )}
          <p>
            You can look Nick up yourself. Search NMLS ID {OFFICER.nmls} on <Ext href={NMLS_CONSUMER_ACCESS}>NMLS Consumer Access</Ext>. You can look up {COMPANY.legalName}{' '}
            by NMLS ID {COMPANY.nmls} the same way.
          </p>
          <p>
            <Pending>COMPLIANCE: read NMLS Consumer Access for NMLS 422150 and 1708856 by hand and set each state to verified in src/content/states.js (VERIFY-STATES.md). Until then these states are owner-confirmed only</Pending>
          </p>
        </div>
        <NickCard from="where-card" />
        </div>
        <div className="n-wrap" style={{ marginTop: 48 }}>
          <UsMap />
          <h2>Where is Nick&apos;s office?</h2>
          <p>
            Nick&apos;s office is in Henderson, Nevada. He lends in every state shaded solid green on the map, not only there.{' '}
            <Pending>NICK: confirm the office</Pending>
          </p>
        </div>
      </section>
      <Band slug="where-we-lend" />
    </Page>
  );
}

// ───────────────────────── One page per state Nick is licensed in ─────────────────────────
// Short on purpose (noindex until Nick adds local detail). No rates, payments or limits. Links to the state housing agency and regulator.
const STATE_LOANS = [['/fha-loans', 'FHA loans'], ['/va-loans', 'VA loans'], ['/conventional-loans', 'Conventional loans'], ['/jumbo-loans', 'Jumbo loans'], ['/refinance', 'Refinance'], ['/cash-out-refinance', 'Cash-out refinance']];

// Each state's city skyline (Pexels, ASSETS.md), for the state page hero and the home page state cards.
export const STATE_SKY = { NV: 'sky-nv', AZ: 'sky-az', CA: 'sky-ca', FL: 'sky-fl', OR: 'sky-or', TN: 'sky-tn', TX: 'sky-tx', VA: 'sky-va', WA: 'sky-wa', UT: 'sky-ut' };

// "Cities we serve": one photo card per city page, the city name over a soft dark fade at the bottom. The whole card is the link.
// State homebuyer programs (state-info.js programList), each in the approved wording. Nothing may say or imply that Nick or SunnyHill offers
// a program until SunnyHill confirms it (VERIFY-LIST.md).
function ProgramList({ items }) {
  return (
    <ul className="n-list r-progs">
      {items.map((p) => (
        <li key={p.name}>
          {p.name} is run by <a className="n-link" href={p.url} target="_blank" rel="noopener noreferrer">{p.by}</a>. Ask Nick whether it&apos;s available through SunnyHill for your situation.
        </li>
      ))}
    </ul>
  );
}

function CityCards({ items, label }) {
  return (
    <ul className="n-statecards r-citycards" aria-label={label}>
      {items.map((c) => (
        <li key={c.to}>
          <Link to={c.to} className="n-statecard2">
            <Stock slot={c.photo} kind="tile" className="n-statecard2__img" sizes="(min-width: 1200px) 260px, (min-width: 600px) 33vw, 50vw" />
            <span className="n-statecard2__name">{c.name}<span className="n-sr"> home loans</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Loan pages linked from every city page (labels only: the copy around them is written per city).
const CITY_LOANS = [
  ['/fha-loans', 'FHA loans'], ['/va-loans', 'VA loans'], ['/conventional-loans', 'Conventional loans, fixed or adjustable'], ['/jumbo-loans', 'Jumbo loans'],
  ['/first-time-buyer', 'Buying your first home'], ['/refinance', 'Refinancing'], ['/rate-and-term-refinance', 'Rate-and-term refinance'],
  ['/va-refinance', 'VA refinance'], ['/cash-out-refinance', 'Cash-out refinance'],
];

// A city page outside Nevada (src/content/city-pages.js): the photo hero, the city's own copy, the loans, local questions, nearby pages,
// calculators and one Learn article, the rate quote section and the state license line.
export function CityPage({ cityKey }) {
  const c = CITY_PAGES[cityKey];
  const state = stateName(c.code);
  const statePath = `/states/${STATE_INFO[c.code].slug}`;
  const lic = NICK_LICENSES.find((l) => l.code === c.code);
  const start = `/get-started?state=${c.code}`;
  return (
    <Page>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: state, to: statePath }, { label: c.name }]}
        h1={`Home loans in ${c.name}, ${state}`}
        lead={c.lead}
        slug={`city-${cityKey}`}
        startTo={start}
        sky={c.photo}
      />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article">
          <article className="r-cityart">
            <h2>Buying or refinancing in {c.name}</h2>
            {c.intro.map((t) => <p key={t}>{rich(t)}</p>)}

            <h2>{c.independent ? `Is ${c.name} in a county?` : `Which county is ${c.name} in?`}</h2>
            <p>{c.areasLead}</p>
            <ul className="n-list">{c.areas.map((a) => <li key={a}>{a}</li>)}</ul>
            <p><Pending>NICK: confirm the {c.name} areas you work in</Pending></p>

            <h2>Homebuyer programs in {state}</h2>
            <ProgramList items={[...(STATE_INFO[c.code].programList || []), ...(c.extraPrograms || [])]} />
            {c.programsNote && <p>{rich(c.programsNote)}</p>}
            <p><Pending>SUNNYHILL: confirm which {state} programs SunnyHill takes part in</Pending></p>

            <h2>Loans Nick offers in {c.name}</h2>
            <p>{c.loansLead}</p>
            <ul className="n-list">{CITY_LOANS.map(([to, label]) => <li key={to}><Link className="n-link" to={to}>{label}</Link></li>)}</ul>

            <QuickAnswers items={c.faqs} />

            <h2>Nearby</h2>
            <ul className="n-list">
              {c.near.map((k) => <li key={k}><Link className="n-link" to={cityPath(k)}>{CITY_PAGES[k].name} home loans</Link></li>)}
              <li><Link className="n-link" to={statePath}>{state} home loans</Link></li>
            </ul>

            <h2>Plan your numbers</h2>
            <ul className="n-list">
              <li><Link className="n-link" to="/calculators/mortgage-payment">Mortgage payment calculator</Link></li>
              <li><Link className="n-link" to="/calculators/home-affordability">Home affordability calculator</Link></li>
              <li><Link className="n-link" to={learnPath(c.learn)}>{LEARN[c.learn].title}</Link></li>
            </ul>

            <p className="n-note r-citylic">
              {OFFICER.name}, NMLS #{OFFICER.nmls}. {lic ? `${lic.label}.` : ''} {COMPANY.legalName}, NMLS #{COMPANY.nmls}.
            </p>
            {c.code === 'TX' && <p className="n-txnotice">{TEXAS_NOTICE} (7 TAC §80.200(b).)</p>}
          </article>
          <aside className="n-aside" aria-label="Talk with Nick">
            <h3>Talk with Nick</h3>
            <p>Call directly at <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>, or start online.</p>
            <div className="n-stack">
              <Link className="n-btn n-btn--primary" to={start} data-from={`city-side-${cityKey}`}>Get started</Link>
            </div>
            <p className="n-note">Not a commitment to lend.</p>
          </aside>
        </div>
      </section>
      <RateQuote slug={`city-${cityKey}`} />
      <Band slug={`city-${cityKey}`} />
    </Page>
  );
}

const GOALS_OK = ['buy', 'refinance', 'equity'];
export function StatePage({ code }) {
  // A goal chosen on the home page (?goal=) rides along into Get started. Read after hydration, so the static page is the same for everyone.
  const [goal, setGoal] = useState('');
  useEffect(() => {
    const g = new URLSearchParams(window.location.search).get('goal');
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the query string only exists in the browser
    if (GOALS_OK.includes(g)) setGoal(g);
  }, []);
  const startHref = `/get-started?state=${code}${goal ? `&goal=${goal}` : ''}`;
  const info = STATE_INFO[code];
  const name = stateName(code);
  const nickLit = nickStateCodes().includes(code);
  const ta = !nickLit && isTemporary(code);
  const matching = visibleReviews().filter((r) => r.location && r.location.split(',').pop().trim() === code).slice(0, 3);
  return (
    <Page>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: name }]}
        h1={`Home loans in ${name}`}
        lead={nickLit ? `Nick Flores is licensed in ${name}. Here is what he offers and where to check.` : ta ? temporaryText(code) : `Nick's license in ${name} is still being checked. Call to confirm.`}
        slug={`state-${code.toLowerCase()}`}
        startTo={startHref}
        sky={STATE_SKY[code]}
      />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-statelayout">
        <div className="n-article" style={{ display: 'block' }}>
          <h2>Who can help me in {name}?</h2>
          <p>
            {OFFICER.name}, {OFFICER.title} at {COMPANY.name} (NMLS #{OFFICER.nmls}), {nickLit ? `is licensed in ${name}` : ta ? `operates in ${name} under Temporary Authority while his license application is reviewed` : `may be able to help in ${name}`}.{' '}
            {COMPANY.legalName} (NMLS #{COMPANY.nmls}) is licensed there too. {info.local && rich(info.local)}
          </p>
          <p><Pending>{info.indexable ? `NICK: add what you know about ${name}, in your words` : `NICK: add what you know about ${name}, in your words, so this page can be indexed. It is short on purpose until then`}</Pending></p>

          <h2>What loans does Nick offer?</h2>
          <ul className="n-list">
            {STATE_LOANS.map(([to, label]) => <li key={to}><Link className="n-link" to={to}>{label}</Link></li>)}
          </ul>
          <p><Pending>SUNNYHILL: confirm which of these loan types are offered in {name}</Pending></p>

          {info.guides && (
            <>
              <h2>Which {name} loan guides should I read?</h2>
              <Links items={info.guides} />
            </>
          )}

          {cityGrid(code).length > 0 && (
            <>
              <h2 id="h-cities">Cities we serve</h2>
              <CityCards items={cityGrid(code)} label={`Cities in ${name}`} />
            </>
          )}

          <h2>Where can I find help from {name}?</h2>
          <p>
            The state&apos;s housing finance agency is the <a className="n-link" href={info.agency.url} target="_blank" rel="noopener noreferrer">{info.agency.name}</a>.
          </p>
          <p>
            Mortgage loan originators in {name} are licensed through the <a className="n-link" href={info.regulator.url} target="_blank" rel="noopener noreferrer">{info.regulator.name}</a>.
            You can check a license there and on <Ext href={NMLS_CONSUMER_ACCESS}>NMLS Consumer Access</Ext>.
          </p>
          <p><Pending>COMPLIANCE: confirm the {name} agency and regulator links are the right offices</Pending></p>
          {info.programList && (
            <>
              <h2>Homebuyer programs in {name}</h2>
              <ProgramList items={info.programList} />
              <p><Pending>SUNNYHILL: confirm which {name} programs SunnyHill takes part in</Pending></p>
            </>
          )}
          {info.programs && info.programs.map((sec) => (
            <Fragment key={sec.h}>
              <h2>{sec.h}</h2>
              <Blocks blocks={sec.blocks} />
            </Fragment>
          ))}

          <QuickAnswers items={stateFaqs(code)} />

          <h2>What disclosures apply in {name}?</h2>
          {code === 'TX' && <p className="n-txnotice">{TEXAS_NOTICE} (7 TAC §80.200(b).)</p>}
          <p><Pending>COMPLIANCE: required {name} disclosures, copied from the regulator</Pending></p>
          <p>{FOOTER_DISCLOSURE} See also <Link className="n-link" to="/disclosures-and-licenses">disclosures and licenses</Link>.</p>
        </div>
        <aside className="n-statecard" aria-label={`Nick Flores in ${name}`}>
          <MiniMap code={code} />
          <p className="n-statecard__h">{nickLit ? `Nick is licensed in ${name}` : ta ? `Nick operates in ${name} under Temporary Authority` : `Nick's ${name} license is being checked`}</p>
          <div className="n-statecard__who">
            <picture>
              <source type="image/avif" srcSet="/brand_assets/nick-336.avif" />
              <source type="image/webp" srcSet="/brand_assets/nick-336.webp" />
              <img src="/brand_assets/nick-336.webp" alt={`${OFFICER.name}, ${OFFICER.title} at ${COMPANY.name}`} width="150" height="189" loading="lazy" decoding="async" />
            </picture>
            <div>
              <p className="n-statecard__n">{OFFICER.name}</p>
              <p className="n-statecard__m">{OFFICER.title}<br />NMLS #{OFFICER.nmls}</p>
              <a className="n-link" href={OFFICER.phoneHref}><Icon name="phone" size="sm" />{OFFICER.phoneDisplay}</a>
            </div>
          </div>
          <Link className="n-btn n-btn--primary" to={startHref} data-from={`state-card-${code.toLowerCase()}`}>Get started in {name}</Link>
          <p className="n-statecard__fine">Not a commitment to lend.</p>
        </aside>
        </div>
      </section>
      {code === 'NV' && (
        <section className="n-section n-bg-warm" aria-label="Nick's office">
          <div className="n-wrap"><OfficeCard /></div>
        </section>
      )}
      {matching.length > 0 && (
        <section className="n-section n-section--rule" aria-labelledby="h-state-rev">
          <div className="n-wrap">
            <h2 id="h-state-rev">What do clients in {name} say?</h2>
            <ReviewList reviews={matching} />
          </div>
        </section>
      )}
      <Band slug={`state-${code.toLowerCase()}`} />
    </Page>
  );
}

// ───────────────────────── Privacy policy ─────────────────────────
export function Legal() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy policy' }]} h1="Privacy policy" lead="How this website handles your information." />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article" style={{ display: 'block', maxWidth: 760 }}>
          <p><Pending>COMPLIANCE: this page is a draft and needs review by SunnyHill Financial compliance and legal before launch</Pending></p>
          <h2>What information does this site collect?</h2>
          <p>
            When you send the contact form, we collect your name, phone number, email address, ZIP code or city, your goal, and any
            optional note you choose to write. We use it to respond to your inquiry. It is sent to {OFFICER.name} and {COMPANY.name}{' '}
            through a customer relationship management (CRM) service, and you get a confirmation email.
          </p>
          <p>
            Please do not send Social Security numbers, bank or card numbers, or other sensitive information through this website&apos;s
            form. The form is not a loan application. If you apply for a loan, you will go to a separate secure application site.
          </p>
          <p>
            If you check the consent box, you agree to be contacted by phone, text, or email about your inquiry. Consent is not a
            condition of any purchase or loan, and you can ask to stop at any time. Message and data rates may apply.
          </p>
          <p>
            We use your approximate location from your internet connection to show your state&apos;s information. We do not store it.{' '}
            <Pending>COMPLIANCE: confirm this wording for the approximate-location suggestion (the host reports a region from the visitor&apos;s network address and this site only reads it, nothing is saved)</Pending>
          </p>
          <p>This website does not currently use advertising cookies. <Pending>COMPLIANCE: update this if analytics or tracking tools are added</Pending></p>
          <p>Links to other sites, including the application page, are governed by those sites&apos; own privacy policies. <Pending>COMPLIANCE: link to the SunnyHill Financial privacy policy</Pending></p>
          <h2>Where are the licenses and loan disclosures?</h2>
          <p>See <Link className="n-link" to="/disclosures-and-licenses">disclosures and licenses</Link>.</p>
        </div>
      </section>
    </Page>
  );
}

// ───────────────────────── Disclosures and licenses ─────────────────────────
export function Disclosures() {
  const nick = nickStateCodes();
  const coOnly = companyOnlyStateCodes();
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Disclosures and licenses' }]} h1="Disclosures and licenses" lead="Who is licensed, where to check, and the notices that apply to loans on this site." />
      <section className="n-section n-section--rule">
        {/* Draft pending compliance review. */}
        <div className="n-wrap n-withside">
        <div className="n-article" style={{ display: 'block', maxWidth: 760 }}>
          <p><Pending>COMPLIANCE: this page is a draft and needs review by SunnyHill Financial compliance and legal before launch</Pending></p>
          <h2>Who is licensed, and where can I check?</h2>
          <p>
            {OFFICER.name}, {OFFICER.title}, {COMPANY.name}, NMLS #{OFFICER.nmls}. {COMPANY.legalName}, NMLS #{COMPANY.nmls}. Check
            license information on <Ext href={NMLS_CONSUMER_ACCESS}>NMLS Consumer Access</Ext>.
          </p>
          <h2>Which states is Nick licensed in?</h2>
          {nick.length ? (
            <>
              <p>A loan officer must be licensed in the state where the home is. Nick lends only in these states:</p>
              <ul className="n-usmap__names n-list">
                {nick.map((c) => <li key={c}>{stateName(c)}</li>)}
              </ul>
              {temporaryStateCodes().map((c) => <p key={c}>Temporary Authority: {temporaryText(c)}</p>)}
              <p>{COMPANY.name} is also licensed in: {coOnly.map(stateName).join(', ')}.</p>
              <p><Pending>COMPLIANCE: these states come from Nick&apos;s NMLS record as the owner read it on 11/28/2026. Re-check before launch</Pending></p>
            </>
          ) : (
            <p>
              No state is listed yet. A state appears here only after its license has been checked on NMLS Consumer Access.
              See <Link className="n-link" to="/where-we-lend">where we lend</Link>.
            </p>
          )}
          <h2>What are Nick&apos;s state licenses?</h2>
          <p>From the NMLS Consumer Access record for {LEGAL_NAME} (NMLS #{OFFICER.nmls}), who uses the approved name {OFFICER.name}:</p>
          <ul className="n-list">{NICK_LICENSES.map((l) => <li key={l.code}>{l.label}</li>)}</ul>
          <p>Utah is Temporary Authority to operate, not a license. Check every license on <Ext href={NMLS_PERSON_URL}>Nick&apos;s NMLS Consumer Access record</Ext>.</p>
          <p><Pending>COMPLIANCE: confirm Utah Temporary Authority is still active on NMLS before launch, and add any state disclosures each regulator requires</Pending></p>
          <h2>Who is SunnyHill Financial?</h2>
          <p>{COMPANY.legalName} (NMLS #{COMPANY.nmls}) is a {COMPANY.kind}, not a direct lender. Its corporate office is at {COMPANY.address}. Phone: <a className="n-link" href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>.</p>
          <h2 id="texas">How do Texas consumers file a complaint?</h2>
          <p className="n-txnotice">{TEXAS_NOTICE}</p>
          <p>Figure: 7 TAC §80.200(b). SunnyHill Financial&apos;s own copy of this notice is on <Ext href={TEXAS_NOTICE_URL}>its Texas notice page</Ext>. <Pending>COMPLIANCE: compare this text word for word with SunnyHill&apos;s approved Texas notice</Pending></p>

          <h2>What loan disclosures apply?</h2>
          <p><strong>{FOOTER_DISCLOSURE}</strong></p>
          <p>
            Information on this website is for general education. It is not an offer, a commitment to lend, or a guarantee of approval,
            rates, terms, or pricing. Loan programs, eligibility, and guidelines are subject to change and vary by borrower, property, and
            location. Contact {OFFICER.name} for current information.
          </p>
          <p>The mortgage calculator gives educational estimates only. It is not a rate quote. See the <Link className="n-link" to="/mortgage-calculator">calculator page</Link>.</p>
          <p><Pending>COMPLIANCE: rate and APR disclaimer wording</Pending></p>

          <h2>Where do the reviews come from?</h2>
          <p>
            Reviews on this site come from Zillow and Bankrate, with dates and links. They are the opinions of the people who wrote them.
            Not every review is shown. See the <Link className="n-link" to="/reviews">reviews page</Link>.
          </p>

          <h2>Equal housing</h2>
          <p>
            {EHO_STATEMENT}.{' '}
            <Pending>COMPLIANCE: LOGO: confirm the size and placement of the HUD Equal Housing Opportunity logo (source in ASSETS.md)</Pending>
          </p>
        </div>
        <NickCard from="disclosures-card" />
        </div>
      </section>
    </Page>
  );
}

// ───────────────────────── Terms and accessibility ─────────────────────────
// Draft pending compliance review. Plain-words text so the mockup reads as finished. SunnyHill legal must approve or replace it.
export function Terms() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Terms' }]} h1="Terms of use" lead="The plain terms for using this website." />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article" style={{ display: 'block', maxWidth: 760 }}>
          <p><Pending>COMPLIANCE: the terms of use text is a draft and needs review by SunnyHill Financial legal before launch</Pending></p>
          <h2>What is this website for?</h2>
          <p>
            This website is run by {OFFICER.name}, {OFFICER.title} at {COMPANY.name}. It explains home loans in general terms and helps you
            get in touch. It is not a loan application, an offer, or a commitment to lend.
          </p>
          <h2>Is the information on this site advice?</h2>
          <p>
            No. It is general education. Loan programs, eligibility and guidelines change and depend on you, the home and the state. Talk with
            Nick about your own situation before you decide anything. Nothing here is legal, tax or financial advice.
          </p>
          <h2>What about the calculator?</h2>
          <p>
            The mortgage calculator gives educational estimates from the numbers you enter. It is not a rate quote. Real payments depend on the
            loan program, your finances, the property and underwriting approval.
          </p>
          <h2>What about reviews and links to other sites?</h2>
          <p>
            Reviews are the opinions of the people who wrote them, copied from the source with a link back to it. Not every review is shown.
            Links to other sites, including the application page and government sites, are for your convenience. Each of those sites has its own
            terms and privacy practices, and we do not control them.
          </p>
          <h2>How do you use what I send?</h2>
          <p>See the <Link className="n-link" to="/privacy">privacy policy</Link>. Please do not send a Social Security number, bank numbers or other sensitive details through this site.</p>
          <h2>Can these terms change?</h2>
          <p>Yes. The current version is the one on this page. Questions: call <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>.</p>
          <p>See also <Link className="n-link" to="/disclosures-and-licenses">disclosures and licenses</Link>.</p>
        </div>
      </section>
    </Page>
  );
}

// Draft pending compliance review.
export function Accessibility() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Accessibility' }]} h1="Accessibility" lead="We want everyone to be able to use this site. If something is hard, tell us." />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article" style={{ display: 'block', maxWidth: 760 }}>
          <p><Pending>COMPLIANCE: the accessibility statement is a draft and needs review by SunnyHill Financial legal before launch</Pending></p>
          <h2>What standard does this site aim for?</h2>
          <p>
            We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2, level AA.{' '}
            <Pending>COMPLIANCE: approve this wording, and whether the site may say it aims to meet WCAG 2.2 AA</Pending>
          </p>
          <h2>What does that mean on this site?</h2>
          <ul className="n-list">
            <li>Every link, button and form can be used with a keyboard.</li>
            <li>Pages are built to work with screen readers and with browser zoom.</li>
            <li>Moving parts stop when your device asks for less motion, and a Pause motion button stops them at any time.</li>
            <li>Pages are checked with automated tools and by hand. Automated tools do not find every problem.</li>
          </ul>
          <h2>How do I get help using this site?</h2>
          <p>
            Call <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a> or write to{' '}
            <a className="n-link" href={`mailto:${OFFICER.email}`}>{OFFICER.email}</a>, and say what you were trying to do. Nick will help you
            directly, by phone or email, and can send information in another form if that works better for you.
          </p>
          <h2>What if I find a problem?</h2>
          <p>Please tell us the page and what went wrong. We read every message and will fix what we can.</p>
        </div>
      </section>
    </Page>
  );
}

// ───────────────────────── Calculator ─────────────────────────
const MortgageCalculator = lazy(() => import('../components/MortgageCalculator'));
function ClientOnly({ children, fallback }) {
  const ready = useMounted();
  return ready ? <Suspense fallback={fallback}>{children}</Suspense> : fallback;
}

export function CalculatorPage() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Calculator' }]} h1="Mortgage payment calculator" lead="An educational estimate you run with your own numbers. It is not a rate quote, an offer, or a commitment to lend." slug="calculator" />
      <section className="n-calc">
        <ClientOnly fallback={<div style={{ minHeight: 480, padding: '64px 24px' }}>Loading calculator...</div>}>
          <MortgageCalculator />
        </ClientOnly>
      </section>
      {/* The explanation sits under the tool. It is static text, so crawlers and AI search read it before JavaScript runs. */}
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article" style={{ display: 'block' }}>
          <h2>How is a monthly mortgage payment calculated?</h2>
          <p>A monthly mortgage payment is made of principal and interest on the loan, plus property taxes, homeowners insurance, and sometimes mortgage insurance or HOA dues.</p>
          <p>The calculator below uses the numbers you enter. It is an educational estimate only, not a rate quote, an offer, or a commitment to lend.</p>
          <h2>What do I enter in the calculator?</h2>
          <p>You enter a home price, a down payment, and a loan term. You also enter an interest rate of your own choosing, plus your estimates for property tax, homeowners insurance, and mortgage insurance.</p>
          <p>Nothing is filled in for you. Whatever you type is an assumption you are testing.</p>
          <h2>What does the result mean?</h2>
          <p>The result is an estimate of a monthly payment and of how a loan balance changes over time, based only on the numbers you entered. It is an educational estimate, not a quote.</p>
          <p>Real payments depend on the loan program, your finances, the property, and underwriting approval. Talk with a loan officer before you rely on any estimate.</p>
          <h3>What does a sample result look like?</h3>
          <p>After you enter your own numbers, the result panel shows these lines, in this order:</p>
          {/* A sample of the result's layout, in plain HTML for readers and crawlers. No figures: a sample payment is a rate and payment claim
              that needs compliance approval first. */}
          <dl className="n-calcsample" aria-label="Sample result layout">
            <div><dt>Estimated monthly payment</dt><dd>The total of the lines below, for one month.</dd></div>
            <div><dt>Principal and interest</dt><dd>Worked out from the loan amount (home price minus down payment), the rate you typed and the term.</dd></div>
            <div><dt>Property tax</dt><dd>Your yearly property tax estimate, divided by 12.</dd></div>
            <div><dt>Homeowners insurance</dt><dd>Your yearly insurance estimate, divided by 12.</dd></div>
            <div><dt>Mortgage insurance</dt><dd>Only if you entered a mortgage insurance rate. The calculator drops it partway through the loan; when real mortgage insurance ends depends on the loan program.</dd></div>
            <div><dt>Total interest and payoff schedule</dt><dd>The interest over the whole term, and a year-by-year table and chart of how the balance goes down.</dd></div>
          </dl>
          <p>Every figure in a real result comes only from what you typed. When you are ready to see your own numbers, <Link className="n-link" to="/get-started">talk with Nick</Link>.</p>
          <p><Pending>COMPLIANCE: a worked example with figures (a sample price, rate and payment) can be added here only with approved wording and the required disclosures</Pending></p>
          <h2>What does the calculator leave out?</h2>
          <p>It does not show closing costs, HOA dues, or your actual loan terms, which depend on the loan program, your finances, the property, and underwriting approval.</p>
        </div>
      </section>
      <Band slug="calculator" heading="Want numbers for your own situation?" text="A calculator only tests assumptions. Talk with Nick about real options." />
    </Page>
  );
}

// ───────────────────────── /loans: every loan page in one list (the "Loans" breadcrumb goes here) ─────────────────────────
export function LoansIndex() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Loans' }]} h1="Home loan options" lead="Each loan has its own page with how it works, who it can fit, what to gather, and the official sources." slug="loans" />
      <section className="n-section n-bg-white" aria-labelledby="h-loans-buy">
        <div className="n-wrap">
          <h2 id="h-loans-buy">Loans for buying a home</h2>
          <Links items={[
            { to: '/fha-loans', title: 'FHA loans', text: 'A loan insured by the Federal Housing Administration.' },
            { to: '/va-loans', title: 'VA loans', text: 'A loan backed by the U.S. Department of Veterans Affairs.' },
            { to: '/conventional-loans', title: 'Conventional loans', text: 'Fixed and adjustable rates, with no government guarantee.' },
            { to: '/jumbo-loans', title: 'Jumbo loans', text: 'For a loan amount above the usual limit.' },
          ]} />
          <h2 style={{ marginTop: 56 }}>Refinancing and home equity</h2>
          <Links items={[
            { to: '/refinance', title: 'Refinance', text: 'When a refinance makes sense and when it does not.' },
            { to: '/rate-and-term-refinance', title: 'Rate-and-term refinance', text: 'Replace your loan with a new rate or term.' },
            { to: '/va-refinance', title: 'VA refinance', text: 'Refinance options for eligible veterans and service members.' },
            { to: '/cash-out-refinance', title: 'Cash-out refinance', text: 'Borrow against your home, with the risks first.' },
          ]} />
          <h2 style={{ marginTop: 56 }}>Help for buyers</h2>
          <Links items={[
            { to: '/buy-a-home', title: 'Buy a home', text: 'The steps from the first call to closing.' },
            { to: '/first-time-buyer', title: 'First-time buyers', text: 'The paperwork and the questions worth asking early.' },
            { to: '/down-payment-help', title: 'Down payment help', text: 'Where help can come from, and where to read the rules.' },
          ]} />
        </div>
      </section>
      <Band slug="loans" />
    </Page>
  );
}

// ───────────────────────── 404 ─────────────────────────
export function NotFound() {
  return (
    <Page>
      <PageHero h1="We could not find that page" lead="It may have moved, or the address may have a typo. These pages are a good place to start." />
      <section className="n-section n-bg-white" aria-labelledby="h-404">
        <div className="n-wrap">
          <h2 id="h-404" className="n-sr">Places to start</h2>
          <p className="n-actions" style={{ marginBottom: 40 }}>
            <Link className="n-btn n-btn--primary" to="/">Go to the home page</Link>
            <Link className="n-link" to="/where-we-lend">See where Nick lends</Link>
          </p>
          <Links items={[
            { to: '/', title: 'Home', text: 'Start here.' },
            { to: '/where-we-lend', title: 'Where Nick lends', text: 'The states where Nick is licensed, on a map.' },
            { to: '/buy-a-home', title: 'Buy a home', text: 'The steps from the first call to closing.' },
            { to: '/refinance', title: 'Refinance', text: 'When a refinance makes sense and when it does not.' },
            { to: '/get-started', title: 'Get started', text: 'A few short questions, then Nick follows up.' },
            { to: '/contact', title: 'Contact', text: 'Call, email, or send a message.' },
          ]} />
        </div>
      </section>
    </Page>
  );
}
