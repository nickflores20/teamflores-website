// /commercial-financing: LeyLine Lending, the commercial finance division of SunnyHill Financial (as the owner describes it; tagged below).
// Design reset (2026-11-28): white and navy, institutional. Gold only for thin lines, small numbers and the primary button. One real photo
// in the hero (a twilight skyline under a flat navy tint) and one beside Our approach (a crane at sunset). No cards over photos, no swirls.
// Rules: no rates, terms, leverage or fees. The $250M wording is Nick's approved text, always with the disclaimer sentence.
import { Link } from 'react-router-dom';
import Page, { Pending } from './Noir';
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
      <div className="c-page">
        <header className="c-hero">
          <Stock slot="com-twilight" kind="bg" className="c-hero__bg" eager fetchHigh sizes="100vw" sharp={1} />
          <div className="n-wrap c-hero__text">
            <nav className="n-crumbs c-crumbs" aria-label="Breadcrumb"><span><Link to="/">Home</Link></span><span> / Commercial financing</span></nav>
            <h1>{LEYLINE.tagline.replace('Complex Transactions', 'complex transactions')}</h1>
            <p className="c-hero__lead">LeyLine Lending is the commercial finance division of {COMPANY.name}: debt, equity, and structured capital.</p>
            <p className="c-hero__size">Institutional projects from $250M. No predetermined maximum.</p>
            <p className="c-hero__note">{LEYLINE_SIZE_DISCLAIMER}</p>
            <p className="c-actions">
              <a className="c-btn c-btn--gold" href="#commercial-form">Submit a Deal</a>
              <a className="c-btn c-btn--ghost" href="tel:+17024976370"><Icon name="phone" size="sm" />Call Nick</a>
            </p>
          </div>
        </header>

        <section className="c-stats" aria-label="LeyLine Lending at a glance">
          <div className="n-wrap">
            <ul className="c-statlist">
              <li><strong>$250M+</strong><span>typical institutional starting point</span></li>
              <li><strong>No</strong><span>predetermined maximum</span></li>
              <li><strong>Nationwide</strong></li>
              <li><strong>Debt, equity</strong><span>and structured capital</span></li>
            </ul>
            <p className="c-statnote">{LEYLINE_SIZE_DISCLAIMER}</p>
          </div>
        </section>

        <section className="c-sec c-sec--tight">
          <div className="n-wrap c-narrow">
            <p><Pending>SUNNYHILL: confirm LeyLine Lending is SunnyHill Financial&apos;s commercial finance division, its legal name, how it is licensed, and approve this page before launch</Pending></p>
            <p>
              LeyLine Lending arranges commercial financing: buying, building, carrying and refinancing commercial property and projects. It is part
              of {COMPANY.name}. Need a home loan instead? Nick also handles residential financing; see the <Link className="n-link" to="/loans">home loan options</Link>.
            </p>
          </div>
        </section>

        <section className="c-sec c-sec--line" id="what-we-finance" aria-labelledby="h-ll-finance">
          <div className="n-wrap c-split">
            <div>
              <h2 id="h-ll-finance">What we finance</h2>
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

        <section className="c-sec c-sec--line" aria-labelledby="our-approach">
          <div className="n-wrap c-split c-split--photo">
            <div>
              <h2 id="our-approach">Our approach</h2>
              <p>
                LeyLine works through a network of banks, private lenders, institutional capital providers and family offices to structure debt,
                equity and structured capital for each deal. The structure follows the project, not the other way around.{' '}
                <Pending>SUNNYHILL: confirm the capital sources LeyLine Lending works with</Pending>
              </p>
              <h2 className="c-h2next">How it works</h2>
              <ol className="c-steps">
                {STEPS.map(([t, d], i) => <li key={t}><span className="c-steps__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
              </ol>
              <p><Pending>SUNNYHILL: confirm these three steps describe how LeyLine Lending works</Pending></p>
            </div>
            <figure className="c-photo" aria-hidden="true">
              <Stock slot="com-crane" kind="portrait" sizes="(min-width: 900px) 460px, 100vw" />
            </figure>
          </div>
        </section>

        <section className="c-sec c-sec--line" aria-labelledby="who-we-work-with">
          <div className="n-wrap">
            <h2 id="who-we-work-with">Who we work with</h2>
            <ul className="c-who">{WHO.map((w, i) => <li key={w}><Icon name={WHO_ICONS[i]} size="lg" className="c-gold" /><span>{w}</span></li>)}</ul>
            <p><Pending>SUNNYHILL: confirm the borrowers and partners LeyLine Lending works with</Pending></p>
          </div>
        </section>

        <section className="c-sec c-sec--line c-faq" id="faq">
          <div className="n-wrap">
            <QuickAnswers items={FAQS['commercial-financing']} />
          </div>
        </section>

        <section className="c-sec c-sec--gray" aria-label="Submit a deal">
          <div className="n-wrap c-formgrid">
            <aside className="c-contact" id="contact" aria-label="Your contact at LeyLine Lending">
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
              <a className="c-btn c-btn--gold" href="#commercial-form">Submit a Deal</a>
            </aside>
            <div className="c-formcard"><CommercialForm /></div>
          </div>
        </section>

        <section className="c-sec" aria-labelledby="h-ll-home">
          <div className="n-wrap c-narrow">
            <h2 id="h-ll-home">Looking for a home loan?</h2>
            <p>Nick also handles residential financing with {COMPANY.name}, NMLS #{COMPANY.nmls}. Start with a plain guide:</p>
            <ul className="c-homelinks">
              {HOME_LOANS.map(([to, l]) => <li key={to}><Link className="n-link" to={to}>{l}</Link></li>)}
            </ul>
          </div>
        </section>

        <section className="c-sec c-sec--line">
          <div className="n-wrap c-narrow">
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
