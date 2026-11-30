// COMPLIANCE REVIEW REQUIRED BEFORE LAUNCH
// Shell for every page: draft banner, sticky two-part header with dropdown menus, footer with the contact block,
// sticky mobile bar, plus small shared pieces (pending notes, review blocks, photo slots). Design rules: DESIGN.md.
import { useEffect, useRef, useState, useSyncExternalStore, Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './noir.css';
import './v6.css';
import './reset.css';
import './round6.css';
import './reset-commercial.css';
import './mobile.css';
import './round7.css';
import { Stock, headerKind } from './stock';
import stockManifest from '../content/stock.json';
import Stars from './Stars';
import { OFFICE } from '../config/office';
import LEYLINE_LOGO from '../content/leyline-logo.json';
import HeaderVideo from './HeaderVideo';
import videoManifest from '../content/video.json';
import { ratingFor } from '../content/ratings';
import {
  OFFICER, COMPANY, DRAFT_BANNER, DRAFT_BANNER_TEXT, MOCK_APPROVED, PHOTO_SLOTS, FOOTER_DISCLOSURE, EHO_STATEMENT, NMLS_CONSUMER_ACCESS, ZILLOW_PROFILE, NICK_LICENSES,
} from '../config/site';
import { ctaUrl } from '../lib/cta';
import { nickStateCodes, stateName, temporaryStateCodes } from '../content/states';
import { STATE_ORDER, stateLink } from '../content/state-info';
import LeadForm from '../components/LeadForm';
import { postLead, LEAD_FALLBACK } from '../lib/lead';
import { CONSENT_VERSION } from '../config/site';
import { findRoute } from '../config/routes';
import { Icon, IconSprite, PAGE_ICON } from './icons';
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
  cfpbArm: 'https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-fixed-rate-and-adjustable-rate-mortgage-arm-loan-en-100/',
  nhd: 'https://www.homeispossiblenv.org/',
  nhdLenders: 'https://www.homeispossiblenv.org/find-lender-agent/find-lender.php',
  nhdEducation: 'https://www.homeispossiblenv.org/page/buyers-education',
  nhdAgency: 'https://www.housing.nv.gov/',
  nhdFirst: 'https://www.homeispossiblenv.org/home-possible-program',
  nhdRepeat: 'https://www.homeispossiblenv.org/home-possible',
  nhdTeachers: 'https://www.homeispossiblenv.org/home-possible-teachers',
  nhdVets: 'https://www.homeispossiblenv.org/veterans',
  ndvs: 'https://veterans.nv.gov/',
  mldNv: 'https://mld.nv.gov/',
  nmlsCa: 'https://www.nmlsconsumeraccess.org/',
  fhfaLimits: 'https://www.fhfa.gov/data/conforming-loan-limit',
  hudOwnerOcc: 'https://answers.hud.gov/FHA/s/article/How-does-FHA-define-owner-occupant',
  hudMip: 'https://www.hud.gov/hud-partners/housing-premium-calculation',
  vaEligibility: 'https://www.va.gov/housing-assistance/home-loans/eligibility/',
  vaLimits: 'https://www.va.gov/housing-assistance/home-loans/loan-limits/',
  cfpbRescind: 'https://www.consumerfinance.gov/ask-cfpb/can-i-change-my-mind-after-i-sign-the-loan-closing-documents-for-my-second-mortgage-or-refinance-what-is-the-right-of-rescission-en-186/',
  nmls: NMLS_CONSUMER_ACCESS,
  zillow: ZILLOW_PROFILE,
};

// Show or hide the [[VERIFY]] notes. In mock mode they stay in the HTML (so the VERIFY-LIST and the launch guard see them) but are
// hidden on screen. Add ?showTags=1 to the address to reveal them for review; ?showTags=0 hides them again. Outside mock mode they
// are always shown.
let tagsShown = false;
const tagListeners = new Set();
const detectTags = () => {
  if (typeof window === 'undefined') return false;
  try {
    const q = new URLSearchParams(window.location.search).get('showTags');
    if (q === '1') { tagsShown = true; window.sessionStorage.setItem('showTags', '1'); }
    else if (q === '0') { tagsShown = false; window.sessionStorage.removeItem('showTags'); }
    else if (!tagsShown && window.sessionStorage.getItem('showTags') === '1') tagsShown = true;
  } catch { /* storage blocked: the address parameter still works for this page */ }
  return tagsShown;
};
function useShowTags() {
  return useSyncExternalStore((cb) => { tagListeners.add(cb); return () => tagListeners.delete(cb); }, detectTags, () => false);
}

// Small dashed note for anything not yet confirmed. Starts with who must answer, e.g. "NICK: ...".
// In production the browser never gets these notes: the client build cuts them out (vite.config.js) and this renders nothing. The server render
// keeps them so the prerender script can list them (VERIFY-LIST.md, the launch guard) before it strips them from the HTML. ?showTags=1 works in dev.
export function Pending({ children }) {
  const show = useShowTags();
  if (!(import.meta.env.DEV || import.meta.env.SSR)) return null;
  return <span className="n-pending" hidden={MOCK_APPROVED && !show}>[[VERIFY: {children}]]</span>;
}

export function Ext({ href, children }) {
  return <a className="n-link" href={SOURCES[href] || href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

// Tiny markup for page copy: [text](/path) internal link, [text](sourceKey or https://...) outside link,
// [[VERIFY: WHO: what]] pending note.
export function rich(text) {
  const parts = String(text).split((import.meta.env.DEV || import.meta.env.SSR) ? /(\[\[VERIFY:[^\]]*\]\]|\[[^\]]+\]\([^)]+\))/g : /(|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part === '') return null; // where a note was (production build): nothing, but the text around it stays in two pieces
    let m = (import.meta.env.DEV || import.meta.env.SSR) && part.match(/^\[\[VERIFY:\s*([^\]]*)\]\]$/);
    if (m) return <Pending key={i}>{m[1].trim()}</Pending>;
    m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m && m[2].startsWith('#')) return <a key={i} className="n-link" href={m[2]}>{m[1]}</a>;
    if (m) return m[2].startsWith('/') ? <Link key={i} className="n-link" to={m[2]}>{m[1]}</Link> : <Ext key={i} href={m[2]}>{m[1]}</Ext>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

// ───────────────────────── Navigation map ─────────────────────────
// Four tabs open a short "Popular" list and one "Get started" link. Three tabs are plain links.
// Every path here is an existing page. Where we lend lives in the footer, not here.
// The licensed states, Nick's, in the order of the plan (live ad states first). Computed from states.js.
export const nickStateLinks = () => {
  const have = nickStateCodes();
  return [...STATE_ORDER.filter((c) => have.includes(c)), ...have.filter((c) => !STATE_ORDER.includes(c))]
    .filter((c) => stateLink(c))
    .map((c) => [stateLink(c), stateName(c)]);
};

// Round 6 (2026-11-28): Buy, Refinance, Home equity, Loan options, Calculators, Learn, About. Buy, Refinance and Home equity open a mega menu
// with three columns (Get started, Popular, Calculators). Loan options and About open a short list. Calculators and Learn are plain links.
export const MENUS = [
  {
    key: 'buy', label: 'Buy', mega: true,
    start: ['/buy-a-home', 'Buy a home', 'The steps from the first call to closing, in plain words.'],
    popular: [
      ['/first-time-buyer', 'First-time buyer'],
      ['/buy/first-time-homebuyer', 'First-time homebuyer resources'],
      ['/down-payment-help', 'Down payment help'],
      ['/buy/va-military', 'VA and military buyers'],
      ['/buy/relocation', 'Moving to a new state'],
      ['/where-we-lend', 'Where we lend'],
    ],
    calcs: [['/calculators/home-affordability', 'Home affordability'], ['/calculators/mortgage-payment', 'Mortgage payment'], ['/calculators/down-payment', 'Down payment'], ['/calculators/rent-vs-buy', 'Rent vs. buy']],
  },
  {
    key: 'refinance', label: 'Refinance', mega: true,
    start: ['/refinance', 'Refinance', 'When a refinance can make sense, and when it does not.'],
    popular: [
      ['/rate-and-term-refinance', 'Rate-and-term refinance'],
      ['/va-refinance', 'VA refinance'],
      ['/cash-out-refinance', 'Cash-out refinance'],
      ['/refinance/debt-consolidation', 'Debt consolidation'],
      ['/learn/should-i-refinance', 'Should I refinance?'],
    ],
    calcs: [['/calculators/refinance', 'Refinance'], ['/calculators/mortgage-payoff', 'Mortgage payoff'], ['/calculators/amortization', 'Amortization'], ['/calculators/debt-consolidation', 'Debt consolidation']],
  },
  {
    key: 'equity', label: 'Home equity', mega: true,
    start: ['/cash-out-refinance', 'Cash-out refinance', 'Borrowing against your home. The risks come first.'],
    popular: [
      ['/refinance/debt-consolidation', 'Debt consolidation'],
      ['/learn/how-home-equity-works', 'How home equity works'],
      ['/learn/should-i-refinance', 'Should I refinance?'],
      ['/rate-and-term-refinance', 'Rate-and-term refinance'],
    ],
    calcs: [['/calculators/home-equity', 'Home equity'], ['/calculators/debt-consolidation', 'Debt consolidation'], ['/calculators/refinance', 'Refinance']],
  },
  {
    key: 'loans', label: 'Loan options',
    popular: [
      ['/fha-loans', 'FHA loans'],
      ['/va-loans', 'VA loans'],
      ['/conventional-loans', 'Conventional loans'],
      ['/jumbo-loans', 'Jumbo loans'],
      ['/conventional-loans#fixed-or-adjustable', 'Fixed and adjustable rate'],
      ['/tools/which-loan', 'Which loan guide'],
      ['/loans', 'All loan options'],
    ],
  },
  { key: 'calculators', label: 'Calculators', to: '/calculators' },
  { key: 'learn', label: 'Learn', to: '/learn' },
  {
    key: 'about', label: 'About', right: true,
    popular: [
      ['/about', 'About Nick'],
      ['/reviews', 'Reviews'],
      ['/where-we-lend', 'Where we lend'],
      ['/tools/document-checklist', 'Document checklist'],
      ['/tools', 'All tools'],
      ['/get-started', 'Talk to Nick'],
      ['/contact', 'Contact'],
    ],
  },
];
export const PLAIN_LINKS = [];
// Kept for tests and the footer: every page the header can reach.
export const NAV_LINKS = [
  ...MENUS.flatMap((m) => (m.to ? [[m.to, m.label]] : [...(m.start ? [[m.start[0], m.start[1]]] : []), ...m.popular, ...(m.calcs || [])])),
  ['/commercial-financing', 'Commercial'], ['/get-started', 'Get started'],
];

// The company logo, as supplied by SunnyHill. Used at its natural size. Needs company brand approval (see the footer note).
const Logo = ({ width = 160, className = '', loading = 'eager' }) => (
  <img className={className} src="/brand_assets/sunnyhill-logo-290.webp" alt="SunnyHill Financial" width={width} height={Math.round((width * 91) / 290)} loading={loading} decoding="async" />
);

// A small uppercase label above a section title. Decorative (the heading says the same thing), so it is hidden from screen readers.
// Design reset (2026-11-28): no labels above section titles. Kept as a no-op so call sites stay simple.
export const Eyebrow = () => null;

// Two brands, one site: every commercial page uses the LeyLine theme, every other page SunnyHill (theme classes on the Page wrapper).
export const isCommercialPath = (pathname) => pathname.startsWith('/commercial-financing');

// The header and footer mark: SunnyHill on residential pages, LeyLine on commercial pages with its parent line. LeyLine shows its supplied
// logo once converted (scripts/make-leyline-logo.mjs); until then its name is set in type, never a drawn logo.
function BrandMark({ footer = false }) {
  const { pathname } = useLocation();
  if (!isCommercialPath(pathname)) {
    return footer
      ? <Logo className="n-footer__logo" width={150} loading="lazy" />
      : <Link className="n-logo" to="/" aria-label="SunnyHill Financial, home"><Logo width={160} /></Link>;
  }
  const inner = (
    <>
      {LEYLINE_LOGO.mark
        ? <img className="n-llmark__img n-llmark__img--mark" src={LEYLINE_LOGO.mark.src} alt="LeyLine Lending logo" width={Math.round((44 * LEYLINE_LOGO.mark.width) / LEYLINE_LOGO.mark.height)} height="44" loading={footer ? 'lazy' : 'eager'} decoding="async" />
        : LEYLINE_LOGO.src && <img className="n-llmark__img" src={LEYLINE_LOGO.src} srcSet={LEYLINE_LOGO.srcSet || undefined} sizes="48px" alt="LeyLine Lending logo" width="48" height="48" loading={footer ? 'lazy' : 'eager'} decoding="async" />}
      <span className="n-llmark__txt">
        <span className="n-llmark__name">LeyLine Lending</span>
        <span className="n-llmark__sub">A division of SunnyHill Financial</span>
      </span>
    </>
  );
  return footer
    ? <p className="n-llmark n-llmark--foot">{inner}</p>
    : <Link className="n-logo n-llmark" to="/commercial-financing">{inner}</Link>;
}

// The commercial page's own main menu: each item jumps to its section.
export const COMMERCIAL_MENU = [['what-we-finance', 'What We Finance'], ['our-approach', 'Approach'], ['process', 'Process'], ['faq', 'FAQ'], ['contact', 'Contact']];
const DEAL_HREF = '/commercial-financing#commercial-form';

// The header, menu and phone-bar button: Apply now (SunnyHill's application link) on residential pages, Submit a Deal on commercial pages.
function PrimaryCta({ place, className = '' }) {
  const { pathname } = useLocation();
  if (isCommercialPath(pathname)) return <a className={`n-btn n-btn--deal ${className}`.trim()} href={DEAL_HREF}>Submit a Deal</a>;
  return <a className={`n-btn n-btn--primary ${className}`.trim()} href={ctaUrl('startApplication', place)} rel="noopener">Apply now</a>;
}

function CommercialNav() {
  return (
    <nav className="n-nav n-nav--ll" aria-label="Main">
      <div><ul>{COMMERCIAL_MENU.map(([id, label]) => <li key={id}><a href={`/commercial-financing#${id}`}>{label}</a></li>)}</ul></div>
    </nav>
  );
}

// Residential | Commercial: two real links (crawlable), on every page. The active one carries aria-current: SunnyHill green on the
// residential site, LeyLine gold on the commercial page.
export function SiteSwitch() {
  const { pathname } = useLocation();
  const commercial = pathname.startsWith('/commercial-financing');
  return (
    <nav aria-label="Residential or commercial">
      <ul className="n-switch">
        <li><Link className="n-switch__res" to="/" aria-current={commercial ? undefined : (pathname === '/' ? 'page' : 'true')}>Residential</Link></li>
        <li><Link className="n-switch__com" to="/commercial-financing" aria-current={commercial ? 'page' : undefined}>Commercial</Link></li>
      </ul>
    </nav>
  );
}

function DesktopNav() {
  const { pathname } = useLocation();
  // Open state belongs to the page it was opened on, so changing page closes it.
  const [st, setSt] = useState({ path: pathname, key: null });
  const open = st.path === pathname ? st.key : null;
  const setOpen = (k) => setSt({ path: pathname, key: typeof k === 'function' ? k(open) : k });
  const nav = useRef(null);
  const timer = useRef(0);
  const by = useRef(null); // how the open menu was opened: 'hover' or 'click'
  // Touch and click outside close the menu.
  useEffect(() => {
    const away = (e) => { if (nav.current && !nav.current.contains(e.target)) setSt((p) => ({ ...p, key: null })); };
    document.addEventListener('pointerdown', away);
    return () => { document.removeEventListener('pointerdown', away); window.clearTimeout(timer.current); };
  }, []);
  // Mouse only: hover opens. Touch and keyboard use the button.
  const enter = (key) => (e) => { if (e.pointerType === 'mouse') { window.clearTimeout(timer.current); if (open !== key) by.current = 'hover'; setOpen(key); } };
  // A click on a menu that hover just opened keeps it open. Otherwise a click toggles.
  const toggle = (key) => { if (open === key && by.current === 'hover') { by.current = 'click'; return; } by.current = 'click'; setOpen(open === key ? null : key); };
  const leave = (e) => { if (e.pointerType === 'mouse') { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(null), 160); } };
  const onKeyDown = (e) => {
    if (e.key === 'Escape' && open) {
      const btn = nav.current.querySelector(`[data-menu="${open}"]`);
      setOpen(null);
      if (btn) btn.focus();
    }
  };
  const onBlur = (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen((k) => (k === e.currentTarget.dataset.item ? null : k)); };
  return (
    <nav className="n-nav" aria-label="Main" ref={nav}>
      <div role="presentation" onKeyDown={onKeyDown}>
      <ul>
        {MENUS.map((m) => (m.to ? (
          <li key={m.key}><Link to={m.to} aria-current={pathname === m.to ? 'page' : undefined}>{m.label}</Link></li>
        ) : (
          <li key={m.key} data-item={m.key} className={m.right ? 'n-nav__right' : undefined} onPointerEnter={enter(m.key)} onPointerLeave={leave} onBlur={onBlur}>
            <button type="button" className="n-nav__btn" data-menu={m.key} aria-expanded={open === m.key} aria-controls={`menu-${m.key}`} onClick={() => toggle(m.key)}>
              {m.label}<span className="n-caret" aria-hidden="true" />
            </button>
            {m.mega ? (
              <div className="n-drop n-mega" id={`menu-${m.key}`} hidden={open !== m.key}>
                <div className="n-mega__col">
                  <p className="n-drop__h">Get started</p>
                  <Link className="n-mega__start" to={m.start[0]} aria-current={pathname === m.start[0] ? 'page' : undefined}>{m.start[1]}</Link>
                  <p className="n-mega__line">{m.start[2]}</p>
                  <Link className="n-mega__go" to="/get-started">Answer a few questions</Link>
                </div>
                <div className="n-mega__col">
                  <p className="n-drop__h">Popular</p>
                  <ul>{m.popular.map(([to, label]) => <li key={to + label}><Link to={to} aria-current={pathname === to ? 'page' : undefined}>{label}</Link></li>)}</ul>
                </div>
                <div className="n-mega__col">
                  <p className="n-drop__h">Calculators</p>
                  <ul>{m.calcs.map(([to, label]) => <li key={to}><Link to={to} aria-current={pathname === to ? 'page' : undefined}><Icon name="calculator" size="sm" />{label}</Link></li>)}</ul>
                  <Link className="n-mega__all" to="/calculators">All calculators</Link>
                </div>
              </div>
            ) : (
              <div className="n-drop n-drop--list" id={`menu-${m.key}`} hidden={open !== m.key}>
                <ul>{m.popular.map(([to, label]) => <li key={to + label}><Link to={to} aria-current={pathname === to ? 'page' : undefined}><Icon name={PAGE_ICON[to.split('#')[0]] || 'file'} size="sm" />{label}</Link></li>)}</ul>
              </div>
            )}
          </li>
        )))}
      </ul>
      </div>
    </nav>
  );
}

// The right side of the main bar on residential pages: the phone, Check Pricing (outlined) and Apply now (solid). Both open SunnyHill's tools.
function HeaderActions() {
  return (
    <div className="n-hdr-cta">
      <a className="n-hdr-phone" href={OFFICER.phoneHref}><Icon name="phone" size="sm" /><span>{OFFICER.phoneDisplay}</span></a>
      <a className="n-btn n-btn--outline n-btn--sm" href={ctaUrl('checkPricing', 'header')} rel="noopener">Check Pricing</a>
      <PrimaryCta place="header" className="n-btn--sm" />
    </div>
  );
}

function MobileMenu({ onClose }) {
  const { pathname } = useLocation();
  const [sec, setSec] = useState(null);
  const close = useRef(null);
  useEffect(() => {
    if (close.current) close.current.focus();
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);
  return (
    <div className={`n-sheet${isCommercialPath(pathname) ? ' n-sheet--ll' : ''}`} id="n-menu" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="n-sheet__top">
        {isCommercialPath(pathname) ? (
          <span className="n-sheet__brand">
            {LEYLINE_LOGO.mark && <img src={LEYLINE_LOGO.mark.src} alt="" width={Math.round((36 * LEYLINE_LOGO.mark.width) / LEYLINE_LOGO.mark.height)} height="36" />}
            <span>LeyLine Lending</span>
          </span>
        ) : <Logo width={140} loading="lazy" />}
        <button className="n-sheet__close" type="button" onClick={onClose} ref={close}>Close</button>
      </div>
      {isCommercialPath(pathname) ? (
        <nav className="n-sheet__nav" aria-label="Menu">
          {COMMERCIAL_MENU.map(([id, label]) => <a key={id} className="n-acc__link" href={`/commercial-financing#${id}`} onClick={onClose}>{label}</a>)}
          <Link className="n-acc__link" to="/" onClick={onClose}>Residential home loans</Link>
        </nav>
      ) : (
      <nav className="n-sheet__nav" aria-label="Menu">
        {MENUS.map((m) => (m.to ? (
          <Link key={m.key} className="n-acc__link" to={m.to} onClick={onClose}>{m.label}</Link>
        ) : (
          <div className="n-acc" key={m.key}>
            <button type="button" className="n-acc__btn" aria-expanded={sec === m.key} aria-controls={`m-${m.key}`} onClick={() => setSec(sec === m.key ? null : m.key)}>
              {m.label}<span className="n-caret" aria-hidden="true" />
            </button>
            <div id={`m-${m.key}`} className="n-acc__panel" hidden={sec !== m.key}>
              {m.start && <><p className="n-acc__h">Get started</p><Link to={m.start[0]} onClick={onClose}>{m.start[1]}</Link></>}
              {m.mega && <p className="n-acc__h">Popular</p>}
              {m.popular.map(([to, label]) => <Link key={to + label} to={to} onClick={onClose}><Icon name={PAGE_ICON[to.split('#')[0]] || 'file'} size="sm" />{label}</Link>)}
              {m.calcs && <><p className="n-acc__h">Calculators</p>{m.calcs.map(([to, label]) => <Link key={to} to={to} onClick={onClose}><Icon name="calculator" size="sm" />{label}</Link>)}</>}
            </div>
          </div>
        )))}
        <Link className="n-acc__link" to="/commercial-financing" onClick={onClose}>Commercial</Link>
        <a className="n-acc__link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>
      </nav>
      )}
      <p className="n-sheet__actions">
        {!isCommercialPath(pathname) && <a className="n-btn n-btn--outline" href={ctaUrl('checkPricing', 'menu')} rel="noopener">Check Pricing</a>}
        <PrimaryCta place="menu" />
      </p>
    </div>
  );
}


// Sticky two-part header: a thin bar with the phone and Apply now, then the logo and the main tabs.
export function Header() {
  const { pathname } = useLocation();
  const [ms, setMs] = useState({ path: pathname, open: false });
  const menu = ms.path === pathname && ms.open;
  const setMenu = (open) => setMs({ path: pathname, open });
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  // While a dark band or a photo header is under the header, the header goes solid white (no see-through smudge over dark color).
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const under = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) under.add(e.target); else under.delete(e.target); });
      setDark(under.size > 0);
    }, { rootMargin: '0px 0px -85% 0px' });
    document.querySelectorAll('.n-deep, .n-cta, .n-band, .n-ll__hero, .n-ll__dark, .n-ll__homeband, .n-ll__strip, .n-home__media, .n-pagehero--photo .n-vid, .n-pagehero--photo .n-stock, .n-tiles, .n-footer').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return (
    <>
      <header className="n-header" data-scrolled={scrolled} data-dark={dark}>
        <div className="n-readbar" aria-hidden="true" />
        <div className="n-topbar">
          <div className="n-wrap n-topbar__in">
            <p className="n-topbar__id">{OFFICER.contactName}, {OFFICER.title}, NMLS #{OFFICER.nmls}</p>
            <SiteSwitch />
          </div>
        </div>
        {/* Phones hide the top bar, so the switch gets its own thin row above the menu bar (never inside the menu). */}
        <div className="n-switchbar"><div className="n-wrap"><SiteSwitch /></div></div>
        <div className="n-mainbar">
          <div className="n-wrap n-mainbar__in">
            <BrandMark />
            {isCommercialPath(pathname) ? <CommercialNav /> : <DesktopNav />}
            {isCommercialPath(pathname) ? <div className="n-hdr-cta"><PrimaryCta place="header" className="n-btn--sm" /></div> : <HeaderActions />}
            <button className="n-menu-btn" type="button" aria-expanded={menu} aria-controls="n-menu" onClick={() => setMenu(true)}>Menu</button>
          </div>
        </div>
      </header>
      {menu && <MobileMenu onClose={() => setMenu(false)} />}
    </>
  );
}

// One button, then the phone number.
export function CtaActions({ slug, label = 'Get started', startTo = '/get-started' }) {
  return (
    <p className="n-actions">
      <Link className="n-btn n-btn--primary" to={startTo} data-from={slug}>{label}</Link>
      <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>
    </p>
  );
}

// The state page skyline: the square crop on phones (smaller file), the wide crop from 600px up. Same photo.
function SkyPicture({ slot }) {
  const m = stockManifest[slot];
  if (!m || !m.kinds.bg) return null;
  const set = (kind, ext) => (m.kinds[kind] ? m.kinds[kind].widths.map((w) => `/stock/${slot}-${kind}-${w}.${ext} ${w}w`).join(', ') : '');
  const bg = m.kinds.bg;
  return (
    <picture className="n-stock n-pagehero__bg">
      {m.kinds.square && <source media="(max-width: 599px)" type="image/avif" srcSet={set('square', 'avif')} sizes="60vw" />}
      {m.kinds.square && <source media="(max-width: 599px)" type="image/webp" srcSet={set('square', 'webp')} sizes="60vw" />}
      <source type="image/avif" srcSet={set('bg', 'avif')} sizes="100vw" />
      <source type="image/webp" srcSet={set('bg', 'webp')} sizes="100vw" />
      <img src={`/stock/${slot}-bg-${bg.widths[bg.widths.length - 1]}.webp`} alt={m.alt} width={bg.w} height={bg.h} loading="eager" decoding="async" {...{ fetchpriority: 'high' }} />
    </picture>
  );
}

// Inner page hero: plain text on the page.
// sky: a city skyline behind the whole hero (state pages), under a flat black overlay (55 percent: white text passes AA even over a white sky).
export function PageHero({ crumbs, h1, lead, slug, startTo, photo, video, media, sky }) {
  const vid = !media && video && videoManifest[video] ? video : '';
  const kind = !media && !vid && photo && headerKind(photo);
  const side = media || vid || kind;
  return (
    <header className={`n-pagehero${side ? ' n-pagehero--photo' : ''}${sky ? ' n-pagehero--skyfull' : ''}`}>
      {sky && <SkyPicture slot={sky} />}
      <div className={side ? 'n-wrap n-pagehero__grid' : 'n-wrap'}>
        <div className="n-pagehero__text">
          {crumbs && (
            <nav className="n-crumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={c.label}>{i > 0 && ' / '}{c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</span>
              ))}
            </nav>
          )}
          <h1>{h1}</h1>
          {lead && <p className="n-pagehero__lead">{lead}</p>}
          {slug && <CtaActions slug={slug} startTo={startTo} />}
        </div>
        {media}
        {vid && <HeaderVideo slot={vid} />}
        {kind && <Stock slot={photo} kind={kind} eager fetchHigh sizes="(min-width: 1024px) 560px, 88vw" />}
      </div>
    </header>
  );
}

// Nick's card for the right side of text pages (About, Reviews, Disclosures, Where we lend): sticky on wide screens, first on phones.
// The headshot is 150px (it is a 336px file, so never shown above 60 percent of its width).
export function NickCard({ startTo = '/get-started', from = 'side-card' }) {
  return (
    <aside className="n-nickcard" aria-label="Talk with Nick Flores">
      <div className="n-nickcard__who">
        <picture>
          <source type="image/avif" srcSet="/brand_assets/nick-336.avif" />
          <source type="image/webp" srcSet="/brand_assets/nick-336.webp" />
          <img src="/brand_assets/nick-336.webp" alt={`${OFFICER.name}, ${OFFICER.title} at ${COMPANY.name}`} width="150" height="189" loading="lazy" decoding="async" />
        </picture>
        <div>
          <p className="n-nickcard__n">{OFFICER.name}</p>
          <p className="n-nickcard__m">{OFFICER.title}<br />NMLS #{OFFICER.nmls}</p>
          <a className="n-link" href={OFFICER.phoneHref}><Icon name="phone" size="sm" />{OFFICER.phoneDisplay}</a>
        </div>
      </div>
      <Link className="n-btn n-btn--primary" to={startTo} data-from={from}>Get started</Link>
      <p className="n-nickcard__fine">Not a commitment to lend.</p>
      <Pending>NICK: NEW HEADSHOT: the file is 336 x 424, so it is shown at 150px or less. Send a larger one and it can be shown bigger and sharper</Pending>
    </aside>
  );
}

// The contact block that goes on every page (footer) and on the contact page.
export function ContactBlock() {
  return (
    <address className="n-contact">
      <span className="n-contact__row"><Icon name="user" size="sm" /><span><strong>{OFFICER.contactName}</strong>, NMLS {OFFICER.nmls}</span></span>
      <span className="n-contact__row"><Icon name="phone" size="sm" /><a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a></span>
      <span className="n-contact__row"><Icon name="mail" size="sm" /><a className="n-link" href={`mailto:${OFFICER.email}`}>{OFFICER.email}</a></span>
      {OFFICE.hasAddress && <span className="n-contact__row"><Icon name="pin" size="sm" /><span>{OFFICE.street}, {OFFICE.suite}<br />{OFFICE.city}, {OFFICE.region} {OFFICE.zip}</span></span>}
    </address>
  );
}

// A marked spot for a real photo. Hidden unless VITE_PHOTO_SLOTS=on so every page looks finished without one.
export function PhotoSlot({ label, note }) {
  if (!PHOTO_SLOTS) return null;
  return (
    <div className="n-slot" role="img" aria-label={`Photo slot: ${label}`}>
      <strong>PHOTO SLOT: {label}</strong>
      {note || 'Drop a real photo here'}
    </div>
  );
}

// The label that goes next to every block of reviews. Wording is a [[VERIFY]] for compliance.
export function SelectedLabel() {
  return (
    <p className="n-selected">
      <strong>Selected reviews.</strong> Not all reviews are shown.{' '}
      <a className="n-link" href={ZILLOW_PROFILE} target="_blank" rel="noopener noreferrer">Read all {ZILLOW.count} reviews on Zillow.</a>{' '}
      <Pending>COMPLIANCE: VERIFY COMPLIANCE: approve the selected-reviews wording</Pending>
    </p>
  );
}

// The Zillow rating covers every review on Zillow. It is not the average of the reviews shown on a page.
export function ReviewAggregate() {
  return (
    <p className="n-rating">
      <Stars value={ZILLOW.rating} source="Zillow" />{' '}
      <span>Zillow rating: <strong>{ZILLOW.rating}</strong> out of 5, from all {ZILLOW.count} reviews on Zillow (read {formatDate(READ_ON)}).</span>{' '}
      <a className="n-link" href={ZILLOW_PROFILE} target="_blank" rel="noopener noreferrer">See Nick&apos;s Zillow profile</a>
    </p>
  );
}

// The stars a review has on its own source. No entry means no stars (and a tag): a rating is never guessed.
export function ReviewScore({ review }) {
  const r = ratingFor(review);
  if (!r) return <span className="n-review__score"><Pending>NICK: add the star rating this review has on {review.source}. It could not be read automatically (the {review.source} reviews panel would not load), so no stars are shown for it</Pending></span>;
  return (
    <span className="n-review__score">
      <Stars value={r.value} scale={r.scale} source={r.source} />
      <span>{r.value} {r.scale === 5 ? 'out of 5' : `/ ${r.scale}`} on {r.source}</span>
    </span>
  );
}

const byline = (r) => `${r.name}${r.location ? `, ${r.location}` : ''}`;

// One review, set large, with the selected-reviews label under it.
export function ReviewQuote({ review }) {
  if (!review) return null;
  return (
    <figure className="n-quote">
      <ReviewScore review={review} />
      <blockquote>{review.text}</blockquote>
      <figcaption>
        {byline(review)}, {formatDate(review.date)}. <span className="n-src"><Icon name="quote" size="sm" />{review.source}</span>.{' '}
        <a className="n-link" href={review.link} target="_blank" rel="noopener noreferrer">Read on {review.source}</a>
      </figcaption>
      <SelectedLabel />
    </figure>
  );
}

// A block of reviews: the label first, then each review in full with name, date, source and link, newest first.
// A block of reviews: the label first, then each review in full with its stars, name, date, source and link, newest first.
export function ReviewList({ reviews }) {
  return (
    <div>
      <SelectedLabel />
      <div className="n-reviews">
        {reviews.map((r) => (
          <article className="n-review" key={r.id} id={`r-${r.id}`}>
            <ReviewScore review={r} />
            <p>{r.text}</p>
            <p className="n-review__by">
              {byline(r)}, {formatDate(r.date)}. <span className="n-src"><Icon name="quote" size="sm" />{r.source}</span>{r.loanType ? `, ${r.loanType.toLowerCase()}` : ''}.{' '}
              <a href={r.link} target="_blank" rel="noopener noreferrer">Read on {r.source}</a>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

// The Home reviews: one slow row that keeps moving (a marquee) while the ambient manager lets it, and holds still on hover, focus and touch, and with
// the Pause motion button. The second copy that makes the loop seamless is aria-hidden and inert. A long review shows its start and a link to the
// full text on /reviews; a short one is shown whole. The row is also a keyboard-scrollable region, and it has two buttons.
const START_AT = 300;
const startOf = (text) => {
  if (text.length <= START_AT) return null;
  const cut = text.slice(0, START_AT);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.-]+$/, '')}…`;
};

function MarqueeCard({ r }) {
  const start = startOf(r.text);
  return (
    <article className="n-review">
      <ReviewScore review={r} />
      <p>{start || r.text}</p>
      {start && <p className="n-review__more"><Link className="n-link" to={`/reviews#r-${r.id}`}>Read the full review</Link></p>}
      <p className="n-review__by">
        {byline(r)}, {formatDate(r.date)}. <span className="n-src"><Icon name="quote" size="sm" />{r.source}</span>.{' '}
        <a href={r.link} target="_blank" rel="noopener noreferrer">Read on {r.source}</a>
      </p>
    </article>
  );
}

export function ReviewMarquee({ reviews }) {
  const box = useRef(null);
  const view = useRef(null);
  useEffect(() => undefined, []);
  useEffect(() => {
    const el = view.current;
    const wrap = box.current;
    if (!el || !wrap) return undefined;
    let t = 0;
    const down = () => { clearTimeout(t); wrap.setAttribute('data-touch', '1'); };
    const up = () => { clearTimeout(t); t = setTimeout(() => wrap.removeAttribute('data-touch'), 3500); };
    el.addEventListener('touchstart', down, { passive: true });
    el.addEventListener('touchend', up, { passive: true });
    return () => { clearTimeout(t); el.removeEventListener('touchstart', down); el.removeEventListener('touchend', up); };
  }, []);
  const by = (dir) => {
    const el = view.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.8), behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <div>
      <SelectedLabel />
      <div className="n-marq" ref={box}>
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a sideways-scrolling region must be reachable by keyboard */}
        <div className="n-marq__view" ref={view} role="region" aria-label="Selected reviews. Use the left and right arrow keys to scroll." tabIndex={0}>
          <div className="n-marq__track">
            <div className="n-marq__set">{reviews.map((r) => <MarqueeCard key={r.id} r={r} />)}</div>
            <div className="n-marq__set n-marq__set--copy" aria-hidden="true" ref={(el) => { if (el) el.setAttribute('inert', ''); }}>
              {reviews.map((r) => <MarqueeCard key={r.id} r={r} />)}
            </div>
          </div>
        </div>
        <div className="n-rowbtns">
          <button type="button" className="n-rowbtn" aria-label="Previous reviews" onClick={() => by(-1)}><span aria-hidden="true">&larr;</span></button>
          <button type="button" className="n-rowbtn" aria-label="Next reviews" onClick={() => by(1)}><span aria-hidden="true">&rarr;</span></button>
        </div>
      </div>
    </div>
  );
}

// On loan and local pages: reviews that match the loan type or the reviewer's city, newest first.
export function LoanReviews({ loanType, chip, city, name }) {
  const list = reviewsFor({ loanType, chip, city });
  const heading = city ? `What do clients in ${name} say?` : `What do clients say about ${name}?`;
  return (
    <section className="n-section n-section--rule" aria-labelledby="n-loan-reviews-h">
      <div className="n-wrap">
        <h2 id="n-loan-reviews-h">{heading}</h2>
        <div style={{ margin: '12px 0 8px' }}><ReviewAggregate /></div>
        {list.length ? <ReviewList reviews={list} /> : (
          <>
            <SelectedLabel />
            <p className="n-note">None of the reviews on file match {city ? 'this place' : 'this loan type'}.</p>
          </>
        )}
        <p className="n-note" style={{ marginTop: 16 }}>See <Link className="n-link" to="/reviews">the reviews page</Link>.</p>
      </div>
    </section>
  );
}

// Closing block: plain words and the contact block beside the form.
export function Band({ slug, heading = 'Talk with Nick', text = 'Send a short message. Bring your questions. Nick will bring a plan.' }) {
  return (
    <section className="n-band n-dark" id="book" aria-labelledby="n-band-h">
      <div className="n-wrap n-band__grid">
        <div>
          <h2 id="n-band-h">{heading}</h2>
          <p style={{ marginTop: 16, maxWidth: '30em' }}>{text}</p>
          <ContactBlock />
        </div>
        <LeadForm page={slug} heading="Send a message" id="noir-lead" />
      </div>
    </section>
  );
}

// ───────────────────────── Footer ─────────────────────────
const FOOT = [
  ['Loan options', [['/fha-loans', 'FHA loans'], ['/va-loans', 'VA loans'], ['/conventional-loans', 'Conventional loans'], ['/jumbo-loans', 'Jumbo loans'], ['/cash-out-refinance', 'Cash-out refinance'], ['/commercial-financing', 'Commercial financing']]],
  ['Buy and refinance', [['/buy-a-home', 'Buy a home'], ['/first-time-buyer', 'First-time buyer'], ['/down-payment-help', 'Down payment help'], ['/refinance', 'Refinance'], ['/rate-and-term-refinance', 'Rate-and-term refinance'], ['/va-refinance', 'VA refinance']]],
  ['SunnyHill and Nick', [['/about', 'About Nick'], ['/learn', 'Learn'], ['/reviews', 'Reviews'], ['/calculators', 'Calculators'], ['/mortgage-calculator', 'Mortgage calculator'], ['/tools/document-checklist', 'Document checklist'], ['/tools/which-loan', 'Which loan guide'], ['/where-we-lend', 'Where we lend']]],
  ['Legal and support', [['/disclosures-and-licenses', 'Disclosures and licenses'], ['/privacy', 'Privacy policy'], ['/terms', 'Terms'], ['/accessibility', 'Accessibility'], ['/contact', 'Talk to us']]],
];
export const FOOTER_LINKS = FOOT.flatMap(([, items]) => items);

export function Footer() {
  return (
    <footer className="n-footer">
      <div className="n-wrap">
        <h2 className="n-sr">Site links, licenses and disclosures</h2>
        <div className="n-footer__grid">
          <div className="n-footer__id">
            <BrandMark footer />
            <p className="n-footer__name">{COMPANY.name}</p>
            <p>
              {COMPANY.legalName}<br />
              <a className="n-link" href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">Company NMLS #{COMPANY.nmls}</a>
            </p>
            <address className="n-contact" style={{ marginTop: 16 }}>
              <span className="n-contact__row"><Icon name="phone" size="sm" /><a className="n-link" href={OFFICE.phoneHref}>{OFFICE.phoneDisplay}</a></span>
              {OFFICE.hasAddress && <span className="n-contact__row"><Icon name="pin" size="sm" /><span>{OFFICE.street}, {OFFICE.suite}<br />{OFFICE.city}, {OFFICE.region} {OFFICE.zip}</span></span>}
            </address>
          </div>
          {FOOT.map(([h, items]) => (
            <nav key={h} aria-label={h}>
              <h3>{h}</h3>
              <ul>{items.map(([to, l]) => <li key={to}><Link to={to}>{l}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        {nickStateLinks().length > 0 && (
          <p className="n-footer__states">
            <strong>Nick Flores is licensed in:</strong>{' '}
            {nickStateLinks().map(([to, label], i) => <Fragment key={to}>{i > 0 && ', '}<Link to={to}>{label}</Link></Fragment>)}
            {temporaryStateCodes().filter((c) => stateLink(c)).length > 0 && (
              <>
                {'. '}<strong>Temporary Authority:</strong>{' '}
                {temporaryStateCodes().filter((c) => stateLink(c)).map((c, i) => <Fragment key={c}>{i > 0 && ', '}<Link to={stateLink(c)}>{stateName(c)}</Link></Fragment>)}
              </>
            )}
          </p>
        )}
        <UpdatesSignup />
        <div className="n-footer__legal">
          <p>
            {COMPANY.legalName}, NMLS #{COMPANY.nmls}. {OFFICER.name}, {OFFICER.title}, NMLS #{OFFICER.nmls}.{' '}
            <strong>{FOOTER_DISCLOSURE}</strong> Look up licenses on{' '}
            <a className="n-link" href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">NMLS Consumer Access</a>.
          </p>
          <p className="n-eho">
            <img src="/brand_assets/equal-housing-opportunity.webp" alt="Equal Housing Opportunity logo" width="48" height="51" loading="lazy" />
            <span><strong>{EHO_STATEMENT}.</strong>{' '}
            <Pending>COMPLIANCE: LOGO: confirm the size and placement of the HUD Equal Housing Opportunity logo (source in ASSETS.md)</Pending></span>
          </p>
          <p><Pending>SUNNYHILL: brand approval for the SunnyHill logo and the green palette taken from sunnyhillfinancial.com</Pending></p>
          <p><Pending>COMPLIANCE: the Apply page this site links to was flagged for showing rate content, confirm it is approved to link</Pending></p>
          <p>
            {OFFICER.name}, NMLS #{OFFICER.nmls}, licenses: {NICK_LICENSES.map((l) => l.label).join('; ')}.{' '}
            <Pending>COMPLIANCE: confirm Utah Temporary Authority is still active on NMLS before launch</Pending>
          </p>
          <p>
            {COMPANY.legalName} is a {COMPANY.kind}, not a direct lender. Corporate office: {COMPANY.address}. <a className="n-link" href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>.
          </p>
          <p>
            Texas consumers: <Link to="/disclosures-and-licenses#texas">how to file a complaint</Link> (7 TAC §80.200(b)).
          </p>
          <p><Pending>COMPLIANCE: rate and APR disclaimer area</Pending></p>
        </div>
      </div>
    </footer>
  );
}

// The phone bar at the bottom of the screen on phones. Loan pages show Check Pricing and Apply now; every other page shows Call and the
// primary button (Apply now, or Submit a Deal on the commercial page).
const LOAN_SLUGS = ['fha-loans', 'va-loans', 'conventional-loans', 'jumbo-loans', 'refinance', 'rate-and-term-refinance', 'va-refinance', 'cash-out-refinance',
  'nevada-fha-loans', 'nevada-va-loans', 'refinance-debt-consolidation'];
export function StickyBar() {
  const { pathname } = useLocation();
  const route = findRoute(pathname);
  const loan = route.kind === 'article' && LOAN_SLUGS.includes(route.slug);
  // The intake has its own buttons at the bottom of each step; the bar would cover them on a phone.
  if (route.kind === 'getstarted') return null;
  return (
    <aside className="n-bar" aria-label={loan ? 'Check pricing or apply' : 'Call or apply'}>
      {loan
        ? <a className="n-btn n-btn--call" href={ctaUrl('checkPricing', `sticky-bar-${route.slug}`)} rel="noopener">Check Pricing</a>
        : <a className="n-btn n-btn--call" href={OFFICER.phoneHref}>Call</a>}
      <PrimaryCta place={loan ? `sticky-bar-${route.slug}` : 'sticky-bar'} />
    </aside>
  );
}

// "Text Nick": a small button at the bottom right on residential pages. Phones get an SMS link, other screens a call link (only one shows).
// On phones it sits above the phone bar, and the footer has room under it, so it never covers the last line of a page.
export function TextNick() {
  const { pathname } = useLocation();
  if (isCommercialPath(pathname) || pathname.startsWith('/get-started')) return null;
  return (
    <aside className="n-textnick" aria-label="Text or call Nick">
      <a className="n-textnick__sms" href="sms:+17024976370"><Icon name="quote" size="sm" />Text Nick<span className="n-sr"> at {OFFICER.phoneDisplay}</span></a>
      <a className="n-textnick__tel" href={OFFICER.phoneHref}><Icon name="phone" size="sm" />Call Nick<span className="n-sr"> at {OFFICER.phoneDisplay}</span></a>
    </aside>
  );
}

// "Get updates" in the footer: an email address, sent to /api/lead as lead_type "updates". No rates are mentioned or sent.
const UPDATES_CONSENT = 'By signing up, you agree to get emails from Nick Flores of SunnyHill Financial. You can unsubscribe at any time.';
function UpdatesSignup() {
  const [state, setState] = useState({ status: 'idle', message: '' });
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.elements.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setState({ status: 'error', message: 'Please enter a valid email address.' }); return; }
    setState({ status: 'sending', message: '' });
    const r = await postLead({ lead_type: 'updates', email, consent: true, consentVersion: CONSENT_VERSION, consentText: UPDATES_CONSENT, website: form.elements.website.value, page: 'footer-updates', pageUrl: window.location.href.split('#')[0] });
    if (r.kind === 'error') { setState({ status: 'error', message: r.message }); return; }
    setState({ status: 'done', message: r.kind === 'sent' ? 'Thanks. You are signed up.' : LEAD_FALLBACK });
    form.reset();
  };
  return (
    <section className="n-updates" aria-labelledby="n-updates-h">
      <h3 id="n-updates-h">Get home buying tips and updates from Nick.</h3>
      {state.status === 'done' ? <p role="status" className="n-updates__done">{state.message}</p> : (
        <form onSubmit={onSubmit} noValidate>
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
            <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label className="n-sr" htmlFor="n-updates-email">Email address</label>
          <input id="n-updates-email" name="email" type="email" autoComplete="email" placeholder="Email address" className="n-field" aria-invalid={state.status === 'error' ? 'true' : undefined} aria-describedby={state.status === 'error' ? 'n-updates-err' : 'n-updates-fine'} />
          <button type="submit" className="n-btn n-btn--primary" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Signing up...' : 'Sign up'}</button>
          {state.status === 'error' && <p id="n-updates-err" role="alert" className="n-err">{state.message}</p>}
        </form>
      )}
      <p id="n-updates-fine" className="n-updates__fine">{UPDATES_CONSENT}</p>
    </section>
  );
}

// False on the server and while hydrating, true afterwards. Used for things that must only run in the browser.
export function useMounted() {
  return useSyncExternalStore(() => () => {}, () => true, () => false);
}

// True once the first page has mounted. Later pages (client-side navigation) fade in; the first view does not.
let firstView = true;

// Wraps every page. Below-the-fold sections fade in once (opacity and a 12px rise, 240ms, ease-out).
// Nothing is hidden in the static HTML, and reduced motion shows everything as it is.
export default function Page({ children }) {
  const js = useMounted();
  const { pathname } = useLocation();
  const ref = useRef(null);
  const [fade] = useState(() => !firstView);
  // Everything is visible from the first paint: no section, heading or photo waits on a scroll animation (design pass, 2026-11-28).
  useEffect(() => { firstView = false; }, []);
  return (
    <div ref={ref} className={`${isCommercialPath(pathname) ? 'theme-commercial' : 'theme-residential'}${js ? ' n-js' : ''}${fade ? ' n-nav-fade' : ''}`}>
      <IconSprite />
      <a className="n-skip" href="#main">Skip to content</a>
      {DRAFT_BANNER && <aside className="n-banner" aria-label="Draft notice">{DRAFT_BANNER_TEXT}</aside>}
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <TextNick />
      <StickyBar />
    </div>
  );
}

export { heroReview, visibleReviews, ZILLOW, READ_ON, formatDate };
