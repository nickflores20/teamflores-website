// /commercial-financing: LeyLine Lending, the commercial finance division of SunnyHill Financial (as the owner described it; confirmation is
// tagged below). Linked from the nav and the footer only; the body links back to the home loan pages.
// Rules: no rates, terms, leverage, fees or dollar amounts. Minimums are tagged for SunnyHill, never stated.
import { Link } from 'react-router-dom';
import Page, { Pending, PageHero } from './Noir';
import { QuickAnswers } from './pages';
import CommercialForm from '../components/CommercialForm';
import { FAQS } from '../content/faqs';
import { OFFICER, COMPANY, FOOTER_DISCLOSURE } from '../config/site';

const FINANCE = [
  ['Acquisitions', 'Buying an existing commercial property or a portfolio of them.'],
  ['Construction', 'Ground-up building and major renovation, usually drawn in stages as the work is done.'],
  ['Bridge financing', 'Short-term financing that carries a property or project until longer-term financing or a sale.'],
  ['Refinancing', 'Replacing existing debt on a commercial property, for example when a loan comes due.'],
  ['Data centers', 'Facilities built or bought to house servers and network equipment.'],
  ['Infrastructure and power', 'Energy, power and other infrastructure projects.'],
  ['Hospitality', 'Hotels and other lodging properties.'],
];

const STEPS = [
  ['Send a short summary', 'Use the form below: the project type, the location, an estimated deal size, the timeline and a few sentences about the project.'],
  ['Talk it through', 'The team reviews the summary, calls you to ask questions, and tells you which documents a full review would need.'],
  ['See the options in writing', 'If the project fits, any terms come in writing after a full review. Nothing is offered or committed before that.'],
];

const WHO = [
  'Owners and operators of commercial property.',
  'Developers starting or finishing a project.',
  'Investors buying, holding or refinancing property.',
  'Brokers and advisors who bring a client’s project.',
  'Businesses buying or building their own space.',
];

export default function Commercial() {
  return (
    <Page>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Commercial financing' }]}
        h1="LeyLine Lending: Commercial Finance Division of SunnyHill Financial"
        lead="Capital for Complex Transactions."
      />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article" style={{ display: 'block', maxWidth: 760 }}>
          <p><Pending>SUNNYHILL: confirm LeyLine Lending is SunnyHill Financial&apos;s commercial finance division, its legal name, how it is licensed, and approve this page before launch</Pending></p>
          <p>
            LeyLine Lending arranges financing for commercial property and projects: buying, building, carrying and refinancing them. It is part
            of {COMPANY.name}. Home loans for the place you live are a separate service, covered by {OFFICER.name} on the
            {' '}<Link className="n-link" to="/loans">home loan pages</Link>.
          </p>

          <h2>What does LeyLine Lending finance?</h2>
          <dl className="n-calcsample">
            {FINANCE.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
          <p>
            Each program sets its own minimum and maximum deal size and its own rules for the property and the borrower. This page does not list
            amounts, because they change. <Pending>SUNNYHILL: dollar minimums (and maximums) for each program. They stay off the page until confirmed</Pending>
          </p>

          <h2>How does it work?</h2>
          <ol className="n-steps3">
            {STEPS.map(([t, d], i) => <li key={t}><span className="n-steps3__n" aria-hidden="true">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
          </ol>
          <p><Pending>SUNNYHILL: confirm these three steps describe how LeyLine Lending works</Pending></p>

          <h2>Who does LeyLine Lending work with?</h2>
          <ul className="n-list">{WHO.map((w) => <li key={w}>{w}</li>)}</ul>
          <p><Pending>SUNNYHILL: confirm the borrowers and partners LeyLine Lending works with</Pending></p>

          <QuickAnswers items={FAQS['commercial-financing']} />

          <h2>Looking for a home loan instead?</h2>
          <p>
            For the home you live in, a second home or a refinance, see <Link className="n-link" to="/fha-loans">FHA loans</Link>,
            {' '}<Link className="n-link" to="/va-loans">VA loans</Link>, <Link className="n-link" to="/conventional-loans">conventional loans</Link>,
            {' '}<Link className="n-link" to="/refinance">refinancing</Link> or <Link className="n-link" to="/first-time-buyer">buying your first home</Link>.
          </p>

          <h2>Disclaimer</h2>
          <p className="n-note n-disclaimer">
            Commercial financing is for business purposes only, not for personal, family or household use. Information on this page is general.
            It is not an offer, a commitment to lend or a guarantee of terms. All financing is subject to review and approval, and programs and
            requirements change. {FOOTER_DISCLOSURE}{' '}
            <Pending>COMPLIANCE: approve this disclaimer and add any commercial lending license or disclosure lines that apply</Pending>
          </p>
        </div>
      </section>
      <section className="n-section n-section--rule">
        <div className="n-wrap" style={{ maxWidth: 760 }}>
          <CommercialForm />
        </div>
      </section>
    </Page>
  );
}
