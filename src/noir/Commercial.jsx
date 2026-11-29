// /commercial-financing: LeyLine Lending, the commercial finance division of SunnyHill Financial (as the owner describes it; tagged below).
// This page alone uses the LeyLine look: deep navy, gold accents, white text (tokens in v6.css under .n-ll). The header, footer and the
// rest of the site stay SunnyHill. Rules: no rates, terms, leverage, fees or dollar amounts. Minimums are tagged for SunnyHill, never stated.
import { Link } from 'react-router-dom';
import Page, { Pending, Eyebrow } from './Noir';
import { QuickAnswers } from './pages';
import { Icon } from './icons';
import { Stock } from './stock';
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
  ['Submit a deal', 'Use the form below: the project type, the location, an estimated deal size, the timeline and a few sentences about the project.'],
  ['Talk it through', 'Nick reviews the summary, calls you with questions, and tells you which documents a full review would need.'],
  ['See the options in writing', 'If the project fits, any terms come in writing after a full review. Nothing is offered or committed before that.'],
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

export default function Commercial() {
  return (
    <Page>
      <div className="n-ll">
        <header className="n-ll__hero">
          <Stock slot="com-skyline" kind="bg" className="n-ll__bg" eager fetchHigh sizes="(min-width: 900px) 83vw, 100vw" sharp={1} />
          <div className="n-wrap n-ll__herotext">
            <nav className="n-crumbs n-ll__crumbs" aria-label="Breadcrumb"><span><Link to="/">Home</Link></span><span> / Commercial financing</span></nav>
            {/* The H1 text stays "LeyLine Lending: Commercial Finance Division of SunnyHill Financial"; it is shown as a big name and a smaller line. */}
            <h1 className="n-ll__h1">
              <span className="n-ll__h1name">LeyLine Lending</span><span className="n-sr">: </span>
              <span className="n-ll__h1sub">Commercial Finance Division of SunnyHill Financial</span>
            </h1>
            <p className="n-ll__tagline">{LEYLINE.tagline}</p>
            <p className="n-ll__size">Institutional projects from $250M. No predetermined maximum.</p>
            <p className="n-ll__sizenote">{LEYLINE_SIZE_DISCLAIMER}</p>
            <p className="n-ll__line" aria-label={LEYLINE.line.join(', ')}>
              {LEYLINE.line.map((w, i) => <span key={w}>{i > 0 && <span className="n-ll__sep" aria-hidden="true">|</span>}{w}</span>)}
            </p>
            <p className="n-ll__actions">
              <a className="n-btn n-ll__btn n-ll__btn--gold" href="#commercial-form">Submit a Deal</a>
              <a className="n-btn n-ll__btn n-ll__btn--ghost" href="tel:+17024976370"><Icon name="phone" size="sm" />Call Nick</a>
            </p>
          </div>
        </header>

        <section className="n-ll__stats" aria-label="LeyLine Lending at a glance">
          <div className="n-wrap">
            <ul className="n-ll__statlist">
              <li><strong>$250M+</strong><span>typical institutional starting point</span></li>
              <li><strong>No</strong><span>predetermined maximum</span></li>
              <li><strong>Nationwide</strong></li>
              <li><strong>Debt, equity</strong><span>and structured capital</span></li>
            </ul>
            <p className="n-ll__statnote">{LEYLINE_SIZE_DISCLAIMER}</p>
          </div>
        </section>

        <section className="n-section n-ll__sec n-ll__sec--2 n-ll__intro">
          <div className="n-wrap" style={{ maxWidth: 760 }}>
            <p><Pending>SUNNYHILL: confirm LeyLine Lending is SunnyHill Financial&apos;s commercial finance division, its legal name, how it is licensed, and approve this page before launch</Pending></p>
            <p>
              LeyLine Lending arranges commercial financing: buying, building, carrying and refinancing commercial property and projects. It is part
              of {COMPANY.name}. Need a home loan instead? Nick also handles residential financing; see the <Link className="n-link" to="/loans">home loan options</Link>.
            </p>
          </div>
        </section>

        <section className="n-section n-ll__sec n-ll__finance" id="what-we-finance" aria-labelledby="h-ll-finance">
          <div className="n-wrap">
            <Eyebrow>Deal types</Eyebrow>
            <h2 id="h-ll-finance">What we finance</h2>
            <ul className="n-ll__grid">
              {FINANCE.map(([icon, t, d]) => (
                <li key={t} className="n-ll__card">
                  <Icon name={icon} size="lg" className="n-ll__icon" />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
            {/* A thin image band under the grid: servers in a data center, under a navy wash. Decorative. */}
            <div className="n-ll__thin" aria-hidden="true"><Stock slot="com-datacenter" kind="wide" sizes="(min-width: 1200px) 1104px, 100vw" /></div>
            <p className="n-ll__note">
              {LEYLINE_SIZE}{' '}
              <Pending>SUNNYHILL: confirm that equity, JV capital and structured debt are offered, and how they are licensed</Pending>
            </p>
          </div>
        </section>

        {/* One image section: cranes at sunset under a navy wash, with one line. */}
        <section className="n-ll__band" aria-label="Debt, equity, and structured capital for complex projects">
          <Stock slot="com-crane" kind="wide" className="n-ll__bandimg" sizes="100vw" />
          <div className="n-wrap n-ll__bandtext"><p>Debt, equity, and structured capital for complex projects.</p></div>
        </section>

        <section className="n-section n-ll__sec n-ll__sec--2" aria-labelledby="our-approach">
          <div className="n-wrap n-ll__split">
            <div>
              <Eyebrow>How we structure deals</Eyebrow>
              <h2 id="our-approach">Our approach</h2>
              <p>
                LeyLine works through a network of banks, private lenders, institutional capital providers and family offices to structure debt,
                equity and structured capital for each deal. The structure follows the project, not the other way around.{' '}
                <Pending>SUNNYHILL: confirm the capital sources LeyLine Lending works with</Pending>
              </p>

              <Eyebrow>Three steps</Eyebrow>
              <h2>How it works</h2>
              <ol className="n-steps3 n-steps3--gold">
                {STEPS.map(([t, d], i) => <li key={t}><span className="n-steps3__n" aria-hidden="true">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
              </ol>
              <p><Pending>SUNNYHILL: confirm these three steps describe how LeyLine Lending works</Pending></p>

              <Eyebrow>Our clients</Eyebrow>
              <h2 id="who-we-work-with">Who we work with</h2>
              <ul className="n-ll__who">{WHO.map((w, i) => <li key={w}><Icon name={WHO_ICONS[i]} size="lg" className="n-ll__icon" /><span>{w}</span></li>)}</ul>
              <p><Pending>SUNNYHILL: confirm the borrowers and partners LeyLine Lending works with</Pending></p>
            </div>
            <aside className="n-ll__contact" id="contact" aria-label="Your contact at LeyLine Lending">
              <p className="n-ll__eyebrow">Your contact</p>
              <picture>
                <source type="image/avif" srcSet="/brand_assets/nick-336.avif" />
                <source type="image/webp" srcSet="/brand_assets/nick-336.webp" />
                <img src="/brand_assets/nick-336.webp" alt={`${OFFICER.name}, ${OFFICER.title}`} width="120" height="151" loading="lazy" decoding="async" />
              </picture>
              <p className="n-ll__cname">{OFFICER.name}</p>
              <p className="n-ll__crole">{OFFICER.title}<br />{COMPANY.name} / LeyLine Lending<br />NMLS #{OFFICER.nmls}</p>
              <p className="n-ll__crow"><Icon name="phone" size="sm" /><a href="tel:+17024976370">702-497-6370</a></p>
              <p className="n-ll__crow"><Icon name="mail" size="sm" /><a href="mailto:Nick@sunnyhillfinancial.com">Nick@sunnyhillfinancial.com</a></p>
              <a className="n-btn n-ll__btn n-ll__btn--gold" href="#commercial-form">Submit a Deal</a>
            </aside>
          </div>
        </section>

        <section className="n-section n-ll__sec n-ll__faq" id="faq">
          <div className="n-wrap">
            <QuickAnswers items={FAQS['commercial-financing']} />
          </div>
        </section>

        <section className="n-section n-ll__sec n-ll__sec--2 n-ll__formwrap">
          <div className="n-wrap" style={{ maxWidth: 820 }}>
            <CommercialForm />
          </div>
        </section>

        <section className="n-section n-ll__sec n-ll__home" aria-labelledby="h-ll-home">
          <div className="n-wrap" style={{ maxWidth: 760 }}>
            <Eyebrow>Residential</Eyebrow>
            <h2 id="h-ll-home">Looking for a home loan?</h2>
            <p>Nick also handles residential financing with {COMPANY.name}, NMLS #{COMPANY.nmls}. Start with a plain guide:</p>
            <ul className="n-ll__homelinks">
              {HOME_LOANS.map(([to, l]) => <li key={to}><Link to={to}>{l}</Link></li>)}
            </ul>
          </div>
        </section>

        <section className="n-section n-ll__sec n-ll__sec--2">
          <div className="n-wrap" style={{ maxWidth: 760 }}>
            <Eyebrow>The fine print</Eyebrow>
            <h2>Disclaimer</h2>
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
