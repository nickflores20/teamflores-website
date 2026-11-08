// COMPLIANCE REVIEW REQUIRED BEFORE LAUNCH
// Warm Noir shell for every page: banner, top bar, footer with the contact block, sticky mobile bar,
// plus small shared pieces (pending notes, review blocks, photo slots).
import { useEffect, useRef, useState, useSyncExternalStore, Fragment } from 'react';
import { Link } from 'react-router-dom';
import './noir.css';
import {
  OFFICER, COMPANY, OFFICE, DRAFT_BANNER, DRAFT_BANNER_TEXT, FOOTER_DISCLOSURE, EHO_STATEMENT, NMLS_CONSUMER_ACCESS, ZILLOW_PROFILE,
} from '../config/site';
import { ctaUrl } from '../lib/cta';
import LeadForm from '../components/LeadForm';
import { ZILLOW, READ_ON, formatDate, heroReview, reviewsFor, visibleReviews } from '../content/reviews';

// Official sources used in copy. Pages write [HUD](hudFha) and the key is looked up here.
export const SOURCES = {
  hudFha: 'https://www.hud.gov/buying/loans',
  hudLimits: 'https://entp.hud.gov/idapp/html/hicostlook.cfm',
  hudCounselors: 'https://www.hud.gov/findacounselor',
  vaLoans: 'https://www.va.gov/housing-assistance/home-loans/',
  vaCoe: 'https://www.va.gov/housing-assistance/home-loans/how-to-request-coe/',
  vaFee: 'https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/',
  cfpbBuying: 'https://www.consumerfinance.gov/owning-a-home/',
  cfpbEstimate: 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/',
  nhd: 'https://www.homeispossiblenv.org/',
  nhdLenders: 'https://www.homeispossiblenv.org/find-lender-agent/find-lender.php',
  nhdEducation: 'https://www.homeispossiblenv.org/page/buyers-education',
  nhdAgency: 'https://www.housing.nv.gov/',
  nmls: NMLS_CONSUMER_ACCESS,
  zillow: ZILLOW_PROFILE,
};

// Small dashed note for anything not yet confirmed. Starts with who must answer, e.g. "NICK: ...".
export function Pending({ children }) {
  return <span className="n-pending">[[VERIFY: {children}]]</span>;
}

export function Ext({ href, children }) {
  return <a className="n-link" href={SOURCES[href] || href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

// Tiny markup for page copy: [text](/path) internal link, [text](sourceKey or https://...) outside link,
// [[VERIFY: WHO: what]] pending note.
export function rich(text) {
  const parts = String(text).split(/(\[\[VERIFY:[^\]]*\]\]|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    let m = part.match(/^\[\[VERIFY:\s*([^\]]*)\]\]$/);
    if (m) return <Pending key={i}>{m[1].trim()}</Pending>;
    m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return m[2].startsWith('/') ? <Link key={i} className="n-link" to={m[2]}>{m[1]}</Link> : <Ext key={i} href={m[2]}>{m[1]}</Ext>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export const NAV_LINKS = [
  ['/fha-loans', 'FHA loans'],
  ['/va-loans', 'VA loans'],
  ['/first-time-buyer', 'First-time buyers'],
  ['/reviews', 'Reviews'],
  ['/about', 'About'],
];

const Mark = () => (
  <svg viewBox="0 0 48 40" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g stroke="#E2663A"><path d="M24 2v4M14 5l2 3.4M34 5l-2 3.4M7 11l3.2 2M41 11l-3.2 2" /></g>
    <g stroke="#F1EADF"><path d="M5 38V20l9-7 5 4" /><path d="M13 38V22l11-9 11 9v16" /><path d="M5 38h38" /></g>
    <rect x="21" y="26" width="3" height="3" fill="#E2663A" stroke="none" /><rect x="25" y="26" width="3" height="3" fill="#E2663A" stroke="none" />
  </svg>
);

export function TopBar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="n-top n-dark">
        <div className="n-wrap n-top__in">
          <Link className="n-brand" to="/">
            <Mark />
            <span>
              <span className="n-brand__name">Nick Flores Sr.</span>
              <span className="n-brand__sub">SunnyHill Financial</span>
            </span>
          </Link>
          <nav className="n-nav" aria-label="Main">
            {NAV_LINKS.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
          <a className="n-btn n-btn--outline n-top__cta" href={ctaUrl('getPreApproved', 'top-bar')} rel="noopener">Get Pre-Approved</a>
          <button className="n-menu-btn" type="button" aria-expanded={open} aria-controls="n-menu" onClick={() => setOpen(true)}>MENU</button>
        </div>
      </header>
      {open && (
        <div className="n-sheet n-dark" id="n-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="n-sheet__top">
            <span className="n-brand__name">Nick Flores Sr.</span>
            <button className="n-sheet__close" type="button" onClick={() => setOpen(false)}>Close</button>
          </div>
          <nav className="n-sheet__nav" aria-label="Menu">
            {NAV_LINKS.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
            <a href={ctaUrl('getPreApproved', 'menu')} rel="noopener">Get Pre-Approved</a>
          </nav>
        </div>
      )}
    </>
  );
}

export function CtaActions({ slug }) {
  return (
    <p className="n-actions">
      <a className="n-btn n-btn--primary" href={ctaUrl('getPreApproved', slug)} rel="noopener">Get Pre-Approved</a>
      <a className="n-link" href={ctaUrl('checkPricing', slug)} rel="noopener">Check Pricing</a>
    </p>
  );
}

// Inner page hero: plain espresso block, breadcrumb, headline, one button.
export function PageHero({ crumbs, h1, lead, slug }) {
  return (
    <header className="n-pagehero n-dark">
      <div className="n-wrap">
        {crumbs && (
          <nav className="n-crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={c.label}>{i > 0 && ' / '}{c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</span>
            ))}
          </nav>
        )}
        <h1>{h1}</h1>
        {lead && <p className="n-pagehero__lead">{lead}</p>}
        {slug && <CtaActions slug={slug} />}
      </div>
    </header>
  );
}

// NMLS numbers, Equal Housing and the review link, on every page under the hero.
export function Facts() {
  return (
    <div className="n-facts">
      <div className="n-wrap n-facts__in">
        <a href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">{OFFICER.name}, NMLS #{OFFICER.nmls}</a>
        <a href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">{COMPANY.legalName}, NMLS #{COMPANY.nmls}</a>
        <span>{EHO_STATEMENT}</span>
        <a href={ZILLOW_PROFILE} target="_blank" rel="noopener noreferrer">Reviews on Zillow</a>
      </div>
    </div>
  );
}

// The contact block that goes on every page (footer) and on the contact page.
export function ContactBlock() {
  return (
    <address className="n-contact">
      <strong>{OFFICER.contactName}</strong>, NMLS {OFFICER.nmls}<br />
      <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>,{' '}
      <a className="n-link" href={`mailto:${OFFICER.email}`}>{OFFICER.email}</a><br />
      {OFFICE.line1}<br />
      {OFFICE.city}<br />
      <Pending>{OFFICE.verify}</Pending>
    </address>
  );
}

// A clearly marked spot for a real photo. Dashed box so it cannot be mistaken for finished work.
export function PhotoSlot({ label, note }) {
  return (
    <div className="n-slot" role="img" aria-label={`Photo slot: ${label}`}>
      <strong>PHOTO SLOT</strong>
      {label}
      <span>{note || 'Drop a real photo here'}</span>
    </div>
  );
}

export function ReviewAggregate({ className = '' }) {
  return (
    <p className={`n-rating ${className}`}>
      <strong>{ZILLOW.rating}</strong> out of 5 on Zillow, {ZILLOW.count} reviews.
      <small>
        This is Nick&apos;s own Zillow profile. Read live on {formatDate(READ_ON)}.{' '}
        <a href={ZILLOW_PROFILE} target="_blank" rel="noopener noreferrer">See every review on Zillow</a>
      </small>
    </p>
  );
}

const byline = (r) => `${r.name}${r.location ? `, ${r.location}` : ''}`;

export function ReviewQuote({ review, note }) {
  if (!review) return null;
  return (
    <figure className="n-quote">
      <blockquote>{review.text}</blockquote>
      <figcaption>
        {byline(review)}, {formatDate(review.date)}. {review.source}.{' '}
        <a href={review.link} target="_blank" rel="noopener noreferrer">Read on {review.source}</a>
        {note && <><br />{note}</>}
      </figcaption>
    </figure>
  );
}

export function ReviewList({ reviews }) {
  return (
    <div className="n-reviews">
      {reviews.map((r) => (
        <article className="n-review" key={r.id}>
          <p>{r.text}</p>
          <p className="n-review__by">
            {byline(r)}, {formatDate(r.date)}. {r.source}{r.loanType ? `, ${r.loanType.toLowerCase()}` : ''}.{' '}
            <a href={r.link} target="_blank" rel="noopener noreferrer">Read on {r.source}</a>
          </p>
        </article>
      ))}
    </div>
  );
}

// On loan and local pages: reviews picked by loan type or the reviewer's city, never by rating.
export function LoanReviews({ loanType, chip, city, name }) {
  const list = reviewsFor({ loanType, chip, city });
  const by = city ? 'where the reviewer lives' : 'loan type';
  const heading = city ? `What do clients in ${name} say?` : `What do clients say about ${name}?`;
  return (
    <section className="n-section n-section--rule" aria-labelledby="n-loan-reviews-h">
      <div className="n-wrap">
        <h2 id="n-loan-reviews-h">{heading}</h2>
        <p className="n-note" style={{ margin: '12px 0 20px' }}>
          Zillow rating: {ZILLOW.rating} out of 5 from {ZILLOW.count} reviews, read on {formatDate(READ_ON)}.
          {list.length ? ` Below are the newest reviews I could read that match ${city ? 'this place' : 'this loan type'}. They are picked by ${by}, not by rating, and not every review is shown.` : ` None of the reviews I could read match ${city ? 'this place' : 'this loan type'}.`}{' '}
          <a className="n-link" href={ZILLOW_PROFILE} target="_blank" rel="noopener noreferrer">Read all {ZILLOW.count} on Zillow</a>, or see <Link className="n-link" to="/reviews">the reviews page</Link>.
        </p>
        {list.length > 0 && <ReviewList reviews={list} />}
      </div>
    </section>
  );
}

// Closing band: plain words and the contact block on one side, the form on the other.
export function Band({ slug, heading = 'Talk with Nick', text = 'Send a short message. Bring your questions. I will bring a plan.' }) {
  return (
    <section className="n-band n-dark" id="book" aria-labelledby="n-band-h">
      <div className="n-band__text">
        <h2 id="n-band-h">{heading}</h2>
        <p>{text}</p>
        <ContactBlock />
      </div>
      <div className="n-band__form"><LeadForm page={slug} heading="Send a message" id="noir-lead" /></div>
    </section>
  );
}

const FOOT_LOANS = [['/fha-loans', 'FHA loans'], ['/va-loans', 'VA loans'], ['/first-time-buyer', 'First-time buyers'], ['/nevada-down-payment-assistance', 'Down payment help'], ['/refinance', 'Refinance'], ['/cash-out-refinance', 'Cash-out refinance'], ['/conventional-loans', 'Conventional loans'], ['/jumbo-loans', 'Jumbo loans']];
const FOOT_PLACES = [['/henderson-mortgage-loan-officer', 'Henderson'], ['/las-vegas-mortgage-loan-officer', 'Las Vegas'], ['/summerlin-mortgage-loan-officer', 'Summerlin'], ['/southern-highlands-mortgage-loan-officer', 'Southern Highlands'], ['/where-we-lend', 'Where we lend']];
const FOOT_MORE = [['/reviews', 'Reviews'], ['/mortgage-calculator', 'Calculator'], ['/about', 'About Nick'], ['/contact', 'Contact'], ['/privacy-disclosures', 'Privacy and disclosures']];

export function Footer() {
  return (
    <footer className="n-footer">
      <div className="n-wrap">
        <div className="n-footer__grid">
          <div className="n-footer__id">
            <p className="n-footer__name">{OFFICER.name}</p>
            <p>
              {OFFICER.title}, {COMPANY.name}<br />
              <a className="n-link" href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">NMLS #{OFFICER.nmls}</a><br />
              {COMPANY.legalName}<br />
              <a className="n-link" href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">Company NMLS #{COMPANY.nmls}</a>
            </p>
            <div style={{ marginTop: 16 }}><ContactBlock /></div>
            <img className="n-footer__logo" src="/brand_assets/sunnyhill-logo.webp" alt="SunnyHill Financial" width="160" height="64" loading="lazy" />
          </div>
          <nav aria-label="Loans"><h3>Loans</h3><ul>{FOOT_LOANS.map(([to, l]) => <li key={to}><Link to={to}>{l}</Link></li>)}</ul></nav>
          <nav aria-label="Places"><h3>Places</h3><ul>{FOOT_PLACES.map(([to, l]) => <li key={to}><Link to={to}>{l}</Link></li>)}</ul></nav>
          <nav aria-label="More"><h3>More</h3><ul>{FOOT_MORE.map(([to, l]) => <li key={to}><Link to={to}>{l}</Link></li>)}</ul></nav>
        </div>
        <div className="n-footer__legal">
          <div className="n-ehobox" role="img" aria-label="Equal Housing Opportunity logo placeholder">
            <span>Equal<br />Housing<br />Opportunity</span>
            <span>[ADD OFFICIAL LOGO]</span>
          </div>
          <div>
            <p>
              {OFFICER.name}, {OFFICER.title}, NMLS #{OFFICER.nmls}. {COMPANY.legalName}, NMLS #{COMPANY.nmls}. {EHO_STATEMENT}.{' '}
              <strong>{FOOTER_DISCLOSURE}</strong> Look up licenses on{' '}
              <a className="n-link" href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">NMLS Consumer Access</a>.
            </p>
            <p><Pending>COMPLIANCE: state license numbers and state disclosures, shown only after each state is checked on NMLS Consumer Access</Pending></p>
            <p><Pending>COMPLIANCE: Texas complaint notice (7 TAC 80.200(b)), paste the approved text if Texas is named</Pending></p>
            <p><Pending>COMPLIANCE: rate and APR disclaimer area</Pending></p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function StickyBar() {
  return (
    <aside className="n-bar" aria-label="Call or get pre-approved">
      <a className="n-btn n-btn--call" href={OFFICER.phoneHref}>Call</a>
      <a className="n-btn n-btn--primary" href={ctaUrl('getPreApproved', 'sticky-bar')} rel="noopener">Get Pre-Approved</a>
    </aside>
  );
}

// False on the server and while hydrating, true afterwards. Used for things that must only run in the browser.
export function useMounted() {
  return useSyncExternalStore(() => () => {}, () => true, () => false);
}

// Wraps every page: banner, skip link, top bar, footer, sticky mobile bar. Small fade-in only.
export default function Page({ children }) {
  const js = useMounted();
  const ref = useRef(null);
  useEffect(() => {
    const els = ref.current ? ref.current.querySelectorAll('[data-reveal]') : [];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('n-in')); return undefined; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('n-in'); io.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={js ? 'n-js' : ''}>
      <a className="n-skip" href="#main">Skip to content</a>
      {DRAFT_BANNER && <aside className="n-banner" aria-label="Draft notice">{DRAFT_BANNER_TEXT}</aside>}
      <TopBar />
      <main id="main">{children}</main>
      <Footer />
      <StickyBar />
    </div>
  );
}

export { heroReview, visibleReviews, ZILLOW, READ_ON, formatDate };
