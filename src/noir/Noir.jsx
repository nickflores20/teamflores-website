// COMPLIANCE REVIEW REQUIRED BEFORE LAUNCH
// Warm Noir preview shell: header, trust bar, footer, sticky mobile bar. Preview only (noindex).
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './noir.css';
import { OFFICER, COMPANY, LICENSED_STATES, FOOTER_DISCLOSURE, EHO_STATEMENT } from '../config/site';
import { ctaUrl } from '../lib/cta';
import DraftBanner from '../components/DraftBanner';

const NoirCtx = createContext({ off: false, setOff: () => {} });

// NMLS IDs are shown as text and link to the Consumer Access home page only (profile URLs are unverified).
export const NMLS_PERSON_URL = 'https://www.nmlsconsumeraccess.org';
export const NMLS_COMPANY_URL = 'https://www.nmlsconsumeraccess.org';
export const COMPANY_NMLS = '1708856';
export const ZILLOW_URL = 'https://www.zillow.com/lender-profile/floresnick/';

// Small dashed note for anything not yet confirmed. Renders [[VERIFY: ...]] so the launch guard can find it.
export function Pending({ children }) {
  return <span className="n-pending">[[VERIFY: {children}]]</span>;
}

export const PREVIEW_LINKS = [
  ['/preview-noir#how', 'How I help'],
  ['/preview-noir#process', 'Process'],
  ['/preview-noir#areas', 'Areas'],
  ['/preview-noir#learn', 'Learn'],
];
export const SITE_LINKS = [
  ['/fha-loans', 'FHA loans'],
  ['/va-loans', 'VA loans'],
  ['/first-time-buyer', 'First-time buyers'],
  ['/henderson-mortgage-loan-officer', 'Henderson'],
];

export function NoirRoot({ children }) {
  const [off, setOff] = useState(false);
  const [js, setJs] = useState(false);
  const [anim, setAnim] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) setOff(true);
    setJs(true);
    // Start the hero motion only after the page has loaded and painted, so it never delays LCP.
    let timer;
    const start = () => { timer = setTimeout(() => setAnim(true), 600); };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
    const els = ref.current ? ref.current.querySelectorAll('[data-reveal]') : [];
    if (reduce.matches || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('n-in'));
      return () => clearTimeout(timer);
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('n-in'); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);

  return (
    <NoirCtx.Provider value={{ off, setOff }}>
      <div ref={ref} className={`noir${off ? ' n-off' : ''}${js ? ' n-js' : ''}${anim ? ' n-anim' : ''}`}>
        <DraftBanner />
        {children}
      </div>
    </NoirCtx.Provider>
  );
}

const Mark = () => (
  <svg className="n-brand__mark" viewBox="0 0 48 40" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g stroke="#E2663A"><path d="M24 2v4M14 5l2 3.4M34 5l-2 3.4M7 11l3.2 2M41 11l-3.2 2" /></g>
    <g stroke="#F1EADF"><path d="M5 38V20l9-7 5 4" /><path d="M13 38V22l11-9 11 9v16" /><path d="M5 38h38" /></g>
    <rect x="21" y="26" width="3" height="3" fill="#E2663A" stroke="none" /><rect x="25" y="26" width="3" height="3" fill="#E2663A" stroke="none" />
  </svg>
);

// Header sits on top of the hero photo.
export function NoirHeader({ links = SITE_LINKS, home = '/' }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="n-header n-dark">
        <div className="n-wrap n-header__in">
          <Link className="n-brand" to={home}>
            <Mark />
            <span>
              <span className="n-brand__name">Nick Flores Sr.</span>
              <span className="n-brand__sub">SunnyHill Financial</span>
            </span>
          </Link>
          <nav className="n-nav" aria-label="Main">
            {links.map(([to, label]) => <Link key={label} to={to}>{label}</Link>)}
          </nav>
          <a className="n-btn n-btn--outline n-header__cta" href={ctaUrl('getPreApproved', 'noir-header')} rel="noopener">Get Pre-Approved</a>
          <button className="n-menu-btn" type="button" aria-expanded={open} aria-controls="n-menu" onClick={() => setOpen(true)}>MENU</button>
        </div>
      </div>
      {open && (
        <div className="n-sheet n-dark" id="n-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="n-sheet__top">
            <span className="n-brand__name">Nick Flores Sr.</span>
            <button className="n-sheet__close" type="button" onClick={() => setOpen(false)}>Close</button>
          </div>
          <nav className="n-sheet__nav" aria-label="Menu">
            {links.map(([to, label]) => <Link key={label} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
            <a href={ctaUrl('getPreApproved', 'noir-menu')} rel="noopener">Get Pre-Approved</a>
          </nav>
        </div>
      )}
    </>
  );
}

export function PauseButton() {
  const { off, setOff } = useContext(NoirCtx);
  return (
    <button className="n-pause" type="button" aria-pressed={off} onClick={() => setOff(!off)}>
      {off ? 'Play motion' : 'Pause motion'}
    </button>
  );
}

// Slow camera move plus light layers that travel with the photo
export function HeroPhoto({ alt = '' }) {
  return (
    <>
      <div className="n-camera" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet="/assets/noir/hero-dusk-home-m.webp" type="image/webp" />
          <img className="n-hero__photo" src="/assets/noir/hero-dusk-home.webp" alt={alt} width="2000" height="1116" fetchpriority="high" decoding="async" />
        </picture>
        <span className="n-glow n-glow--1" /><span className="n-glow n-glow--2" /><span className="n-glow n-glow--3" />
        <span className="n-glow n-glow--fire" />
        <span className="n-pool"><span /></span>
        <span className="n-city"><i /><i /></span>
      </div>
      <div className="n-shade" aria-hidden="true" />
    </>
  );
}

const EhoMark = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M3 11 12 3l9 8M5 10v10h14V10" /><path d="M9 14h6M9 17h6" />
  </svg>
);

// Trust bar: individual NMLS, company NMLS, Equal Housing, reviews link only (no numbers, no review text)
export function TrustBar() {
  return (
    <div className="n-trust n-dark">
      <div className="n-wrap n-trust__in">
        <span><a href={NMLS_PERSON_URL} target="_blank" rel="noopener noreferrer">NMLS #{OFFICER.nmls}</a></span>
        <span>
          <a href={NMLS_COMPANY_URL} target="_blank" rel="noopener noreferrer">{COMPANY.name}, Inc. NMLS #{COMPANY_NMLS}</a>
        </span>
        <span className="n-eho"><EhoMark /> {EHO_STATEMENT}</span>
        <span>
          <a href={ZILLOW_URL} target="_blank" rel="noopener noreferrer">Reviews on Zillow</a>{' '}
          <Pending>review count, link only, no rating text</Pending>
        </span>
      </div>
    </div>
  );
}

export function Row({ to, num, title, text }) {
  return (
    <li>
      <Link className="n-row" to={to}>
        {num && <span className="n-row__num">{num}</span>}
        <span className="n-row__title">{title}</span>
        <span className="n-row__text">{text}</span>
        <span className="n-row__arrow" aria-hidden="true">→</span>
      </Link>
    </li>
  );
}

export function NoirFooter() {
  return (
    <footer className="n-footer">
      <div className="n-wrap">
        <div className="n-footer__grid">
          <div className="n-footer__id">
            <p className="n-footer__name">{OFFICER.name}</p>
            <p>
              {OFFICER.title}<br />
              <a href={NMLS_PERSON_URL} target="_blank" rel="noopener noreferrer">NMLS #{OFFICER.nmls}</a><br />
              {COMPANY.name}, Inc.<br />
              <a href={NMLS_COMPANY_URL} target="_blank" rel="noopener noreferrer">Company NMLS #{COMPANY_NMLS}</a>
            </p>
            <p style={{ marginTop: 12, fontSize: 14 }}>
              Licensed states: {LICENSED_STATES.join(', ')}. Nevada license #23814. Florida #LO58864. California DBO #422150.{' '}
              <Pending>confirm on NMLS Consumer Access</Pending>
            </p>
            <img className="n-footer__logo" src="/brand_assets/sunnyhill-logo.webp" alt="SunnyHill Financial" width="160" height="60" loading="lazy" />
          </div>
          <div>
            <h3 className="n-eyebrow">Contact</h3>
            <ul>
              <li><a href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a></li>
              <li><a href="mailto:Nick@SunnyhillFinancial.com">Nick@SunnyhillFinancial.com</a></li>
              <li><Pending>Henderson office address, held until confirmed</Pending></li>
            </ul>
          </div>
          <div>
            <h3 className="n-eyebrow">Pages</h3>
            <ul>
              <li><Link to="/fha-loans">FHA loans</Link></li>
              <li><Link to="/va-loans">VA loans</Link></li>
              <li><Link to="/first-time-buyer">First-time buyers</Link></li>
              <li><Link to="/mortgage-calculator">Calculator</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="n-eyebrow">Legal</h3>
            <ul>
              <li><Link to="/privacy-disclosures">Privacy and disclosures</Link></li>
              <li><a href="https://www.nmlsconsumeraccess.org" target="_blank" rel="noopener noreferrer">NMLS Consumer Access</a></li>
            </ul>
          </div>
        </div>
        <div className="n-footer__legal">
          <div className="n-ehobox" role="img" aria-label="Equal Housing Opportunity logo placeholder">
            <span>Equal<br />Housing<br />Opportunity</span>
            <span>[ADD OFFICIAL LOGO]</span>
          </div>
          <div>
            <p>{OFFICER.name}, {OFFICER.title}, NMLS #{OFFICER.nmls}. {COMPANY.name}, Inc., NMLS #{COMPANY_NMLS}. {EHO_STATEMENT}. <strong>{FOOTER_DISCLOSURE}</strong></p>
            <p><Pending>Texas complaint notice (7 TAC 80.200(b)): paste approved text, compliance to confirm</Pending></p>
            <p><Pending>rate and APR disclaimer area, compliance to fill</Pending></p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function NoirBar() {
  return (
    <div className="n-bar">
      <a className="n-btn n-btn--call" href={OFFICER.phoneHref}>Call</a>
      <a className="n-btn n-btn--primary" href={ctaUrl('getPreApproved', 'noir-bar')} rel="noopener">Get Pre-Approved</a>
    </div>
  );
}
