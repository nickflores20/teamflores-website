// /commercial-financing: LeyLine Lending, the commercial finance division of SunnyHill Financial (as the owner describes it; tagged below).
// Round 6 (2026-11-28): dark, sharp and quiet. Deep navy and near-black sections with a few white ones, 1px hairlines (white at 10 percent),
// a faint CSS grid in the hero and the process section, Inter Light for large headlines, gold only for thin lines, numbers and the primary button.
// Its own navy, gold and logo; nothing is taken from any other company with a similar name.
// Motion: sections below the first screen fade in once (opacity and a 12px rise, 500ms, ease-out) when script runs and motion is allowed.
// Without script, or with reduced motion, everything is simply there. Nothing loops or plays by itself.
// Rules: no rates, terms, leverage or fees. The $250M wording is Nick's approved text, always with the disclaimer sentence.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Page, { Pending } from './Noir';
import { QuickAnswers } from './pages';
import { Icon } from './icons';
import { Stock } from './stock';
import stockManifest from '../content/stock.json';

const HOUSTON = stockManifest['com-houston'].kinds.bg;
import CommercialForm from '../components/CommercialForm';
import { FAQS } from '../content/faqs';
import { LEYLINE, LEYLINE_SIZE, LEYLINE_SIZE_DISCLAIMER } from './LeyLine';
import { OFFICER, COMPANY, FOOTER_DISCLOSURE } from '../config/site';


const FINANCE = [
  ['building', 'Acquisitions', 'Buying an existing commercial property or a portfolio of them.'],
  ['hammer', 'Construction', 'Ground-up building and major renovation, usually drawn in stages as the work is done.'],
  ['bridge', 'Bridge', 'Short-term financing that carries a property or project until longer-term financing or a sale.'],
  ['refresh', 'Refinancing', 'Replacing existing debt on a commercial property, for example when a loan comes due.'],
  ['server', 'Data Centers', 'Facilities built or bought to house servers, network and power equipment.'],
  ['zap', 'Infrastructure & Power', 'Energy, power and other infrastructure projects.'],
  ['hotel', 'Hospitality', 'Hotels and other lodging properties.'],
  ['layers', 'Private Credit & Structured Debt', 'Financing built in layers, such as senior and subordinate debt, when one loan does not fit the deal.'],
  ['handshake', 'Equity & JV Capital', 'Equity and joint-venture partners for projects that need more than debt.'],
];

const STEPS = [
  ['Submit a deal', 'Send the project type, location, estimated size, timeline and a short description through the form below.'],
  ['Initial review', 'Nick reviews the summary, calls you with questions, and lists the documents a full review would need.'],
  ['Capital partners', 'The project goes to the banks, private lenders, institutional capital providers or family offices that fit it.'],
  ['Terms in writing', 'If the project fits, any terms come in writing after a full review. Nothing is offered or committed before that.'],
];

// Four focus areas, alternating photo left and right. Each photo is a real Pexels photo with no readable signs (ASSETS.md).
const FOCUS = [
  ['01', 'Data centers', 'Data centers and digital infrastructure', 'Financing for facilities that house servers, network and power equipment, from ground-up builds to acquisitions.', 'Structures can combine construction debt, equity and longer-term financing.', 'com-datacenter'],
  ['02', 'Power', 'Power and energy infrastructure', 'Energy, power and other infrastructure projects, where the timeline and the capital stack matter as much as the asset.', 'Each project is reviewed on its own terms with capital partners that finance this kind of asset.', 'com-power'],
  ['03', 'Construction', 'Ground-up construction and development', 'Ground-up building and major redevelopment, usually funded in stages as the work is done.', 'Debt, equity and structured capital can be combined for each phase of a project.', 'com-build'],
  ['04', 'Commercial real estate', 'Commercial real estate acquisitions and refinancing', 'Buying an existing property or portfolio, or replacing debt on a commercial property when a loan comes due.', 'All financing is subject to review, capital partner requirements and underwriting.', 'sky-tx-dallas'],
];

const WHO = [
  'Owners and operators of commercial property.',
  'Developers starting or finishing a project.',
  'Investors buying, holding or refinancing property.',
  'Brokers and advisors who bring a client’s project.',
  'Businesses buying or building their own space.',
];

const HOME_LOANS = [['/fha-loans', 'FHA loans'], ['/va-loans', 'VA loans'], ['/conventional-loans', 'Conventional loans'], ['/first-time-buyer', 'First-time buyers'], ['/refinance', 'Refinance']];
const WHO_ICONS = ['building', 'hammer', 'coins', 'handshake', 'landmark'];

// Fade in once, below the first screen only. Marks nothing when script is off or reduced motion is on, so nothing is ever left hidden.
function useFadeIn(root) {
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const items = [...el.querySelectorAll('[data-fade]')].filter((x) => x.getBoundingClientRect().top > window.innerHeight);
    items.forEach((x) => x.classList.add('is-pre'));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove('is-pre'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach((x) => io.observe(x));
    return () => { io.disconnect(); items.forEach((x) => x.classList.remove('is-pre')); };
  }, [root]);
}

const Arrow = () => <svg className="c-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" /></svg>;

export default function Commercial() {
  const root = useRef(null);
  useFadeIn(root);
  return (
    <Page>
      <div className="c-page" ref={root}>
        <header className="c-hero c-grid">
          {/* Phones: deep navy and the fine grid, no photo (fast). From 768px up: the Houston skyline at night. */}
          <picture className="n-stock c-hero__bg">
            <source media="(max-width: 767px)" srcSet="/blank.gif" />
            <source type="image/avif" srcSet={HOUSTON.widths.map((w) => `/stock/com-houston-bg-${w}.avif ${w}w`).join(', ')} sizes="100vw" />
            <source type="image/webp" srcSet={HOUSTON.widths.map((w) => `/stock/com-houston-bg-${w}.webp ${w}w`).join(', ')} sizes="100vw" />
            <img src={`/stock/com-houston-bg-${HOUSTON.widths[HOUSTON.widths.length - 1]}.webp`} alt="" width={HOUSTON.w} height={HOUSTON.h} loading="eager" decoding="async" {...{ fetchpriority: 'high' }} />
          </picture>
          <div className="n-wrap c-hero__text">
            <nav className="n-crumbs c-crumbs" aria-label="Breadcrumb"><span><Link to="/">Home</Link></span><span> / Commercial financing</span></nav>
            <h1>{LEYLINE.tagline.replace('Complex Transactions', 'complex transactions')}</h1>
            <p className="c-hero__lead">LeyLine Lending is the commercial finance division of {COMPANY.name}: debt, equity, and structured capital.</p>
            <p className="c-hero__size">Institutional projects from $250M. No predetermined maximum.</p>
            <p className="c-hero__note">{LEYLINE_SIZE_DISCLAIMER}</p>
            <p className="c-actions">
              <a className="c-btn c-btn--gold" href="#commercial-form">Submit a Deal</a>
              <a className="c-btn c-btn--line" href="tel:+17024976370">Call Nick<Arrow /></a>
            </p>
          </div>
        </header>

        <section className="c-stats" aria-label="LeyLine Lending at a glance">
          <div className="n-wrap">
            <ul className="c-statlist">
              <li><strong>$250M+</strong><span>Typical institutional starting point</span></li>
              <li><strong>No max</strong><span>No predetermined maximum transaction size</span></li>
              <li><strong>Nationwide</strong><span>Projects across the United States</span></li>
              <li><strong>Debt + Equity</strong><span>Debt, equity, and structured capital</span></li>
            </ul>
            <p className="c-statnote">{LEYLINE_SIZE_DISCLAIMER}</p>
          </div>
        </section>

        <section className="c-sec c-sec--navy c-sec--tight" data-fade>
          <div className="n-wrap c-narrow">
            <p><Pending>SUNNYHILL: confirm LeyLine Lending is SunnyHill Financial&apos;s commercial finance division, its legal name, how it is licensed, and approve this page before launch</Pending></p>
            <p className="c-intro">
              LeyLine Lending arranges commercial financing: buying, building, carrying and refinancing commercial property and projects. It is part
              of {COMPANY.name}. Need a home loan instead? Nick also handles residential financing; see the <Link className="n-link" to="/loans">home loan options</Link>.
            </p>
          </div>
        </section>

        {/* One full-width image band: a crane at sunset under a navy tint, with one line. */}
        <section className="c-band" aria-label="Debt, equity, and structured capital for complex projects">
          <Stock slot="com-crane" kind="wide" className="c-band__img" sizes="100vw" sharp={1} />
          <div className="n-wrap c-band__text"><p>Debt, equity, and structured capital for complex projects.</p></div>
        </section>

        <section className="c-sec c-sec--deep" aria-labelledby="h-focus">
          <div className="n-wrap">
            <h2 id="h-focus" className="c-h2">Focus areas</h2>
            <p className="c-sub"><Pending>SUNNYHILL: confirm the four focus areas and their wording</Pending></p>
            <div className="c-focus">
              {FOCUS.map(([n, label, h, a, b, slot], i) => (
                <article key={n} className={`c-row${i % 2 ? ' c-row--flip' : ''}`} data-fade>
                  <figure className="c-row__img"><Stock slot={slot} kind="tile" sizes="(min-width: 900px) 560px, 100vw" /></figure>
                  <div className="c-row__text">
                    <p className="c-label"><span>{n}</span> / {label}</p>
                    <h3>{h}</h3>
                    <p>{a}</p>
                    <p>{b}</p>
                    <a className="c-btn c-btn--line c-btn--sm" href="#commercial-form">Discuss a project<span className="n-sr"> in {h.toLowerCase()}</span><Arrow /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="c-sec c-sec--white" id="what-we-finance" aria-labelledby="h-ll-finance">
          <div className="n-wrap c-split" data-fade>
            <div>
              <h2 id="h-ll-finance" className="c-h2">What we finance</h2>
              <p>{LEYLINE_SIZE}</p>
              <p><Pending>SUNNYHILL: confirm that equity, JV capital and structured debt are offered, and how they are licensed</Pending></p>
            </div>
            <ul className="c-sectors">
              {FINANCE.map(([icon, t, d]) => (
                <li key={t}>
                  <Icon name={icon} size="md" className="c-gold" />
                  <div><h3>{t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="c-sec c-sec--navy" id="our-approach" aria-labelledby="h-approach">
          <div className="n-wrap c-split" data-fade>
            <h2 id="h-approach" className="c-h2">Our approach</h2>
            <div>
              <p className="c-lead">
                LeyLine works through a network of banks, private lenders, institutional capital providers and family offices to structure debt,
                equity and structured capital for each deal. The structure follows the project, not the other way around.
              </p>
              <p><Pending>SUNNYHILL: confirm the capital sources LeyLine Lending works with</Pending></p>
            </div>
          </div>
        </section>

        <section className="c-sec c-sec--deep c-grid" id="process" aria-labelledby="h-process">
          <div className="n-wrap" data-fade>
            <h2 id="h-process" className="c-h2">Process</h2>
            <ol className="c-steps">
              {STEPS.map(([t, d], i) => <li key={t}><span className="c-steps__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}
            </ol>
            <p className="c-sub"><Pending>SUNNYHILL: confirm these four steps describe how LeyLine Lending works</Pending></p>
          </div>
        </section>

        <section className="c-sec c-sec--navy" id="who-we-work-with" aria-labelledby="h-who">
          <div className="n-wrap" data-fade>
            <h2 id="h-who" className="c-h2">Who we work with</h2>
            <ul className="c-who">{WHO.map((w, i) => <li key={w}><Icon name={WHO_ICONS[i]} size="lg" className="c-gold" /><span>{w}</span></li>)}</ul>
            <p className="c-sub"><Pending>SUNNYHILL: confirm the borrowers and partners LeyLine Lending works with</Pending></p>
          </div>
        </section>

        <section className="c-sec c-sec--deep c-faq" id="faq">
          <div className="n-wrap" data-fade>
            <QuickAnswers items={FAQS['commercial-financing']} />
          </div>
        </section>

        <section className="c-sec c-sec--navy" id="contact" aria-label="Your contact and the deal form">
          <div className="n-wrap">
            <div className="c-contactcard">
              <aside className="c-contact" aria-label="Your contact at LeyLine Lending">
                <h2 className="c-contact__h">Your contact</h2>
                <picture>
                  <source type="image/avif" srcSet="/brand_assets/nick-336.avif" />
                  <source type="image/webp" srcSet="/brand_assets/nick-336.webp" />
                  <img src="/brand_assets/nick-336.webp" alt={`${OFFICER.name}, ${OFFICER.title}`} width="120" height="151" loading="lazy" decoding="async" />
                </picture>
                <p className="c-contact__name">{OFFICER.name}</p>
                <p className="c-contact__role">{OFFICER.title}<br />{COMPANY.name} / LeyLine Lending<br />NMLS #{OFFICER.nmls}</p>
                <p className="c-contact__row"><Icon name="phone" size="sm" /><a href="tel:+17024976370">702-497-6370</a></p>
                <p className="c-contact__row"><Icon name="mail" size="sm" /><a href="mailto:Nick@sunnyhillfinancial.com">Nick@sunnyhillfinancial.com</a></p>
              </aside>
              <div className="c-formcard"><CommercialForm /></div>
            </div>
          </div>
        </section>

        <section className="c-sec c-sec--white" aria-labelledby="h-ll-home">
          <div className="n-wrap c-narrow">
            <h2 id="h-ll-home" className="c-h2">Looking for a home loan?</h2>
            <p>Nick also handles residential financing with {COMPANY.name}, NMLS #{COMPANY.nmls}. Start with a plain guide:</p>
            <ul className="c-homelinks">
              {HOME_LOANS.map(([to, l]) => <li key={to}><Link className="n-link" to={to}>{l}</Link></li>)}
            </ul>
          </div>
        </section>

        <section className="c-sec c-sec--deep">
          <div className="n-wrap c-narrow">
            <h2 className="c-h2">Disclaimer</h2>
            <p className="n-note n-disclaimer">
              Commercial financing is for business purposes only, not for personal, family or household use. Information on this page is general.
              It is not an offer, a commitment to lend or a guarantee of terms. All financing is subject to review and approval, and programs and
              requirements change. {FOOTER_DISCLOSURE}{' '}
              <Pending>COMPLIANCE: approve this disclaimer and add any commercial lending license or disclosure lines that apply</Pending>
            </p>
          </div>
        </section>
      </div>
    </Page>
  );
}
