import { Link } from 'react-router-dom';
import { OFFICER } from '../config/site';
import { ctaUrl } from '../lib/cta';
import LeadForm from '../components/LeadForm';
import {
  NoirRoot, NoirHeader, PauseButton, HeroPhoto, TrustBar, Row, NoirFooter, NoirBar, Pending,
} from './Noir';

// Preview of the loan page template: question H2s, first-sentence answers, visible text, one clear CTA.
export default function NoirLoan() {
  return (
    <NoirRoot>
      <header className="n-hero n-hero--short n-dark">
        <HeroPhoto />
        <NoirHeader />
        <div className="n-hero__content">
          <div className="n-wrap">
            <nav className="n-crumbs" aria-label="Breadcrumb">
              <Link to="/preview-noir">Home</Link> / Loan programs / FHA loans
            </nav>
            <h1>FHA home loans in <em>Nevada</em></h1>
            <p className="n-hero__lead">
              FHA loans are insured by the Federal Housing Administration. Buyers often look at them when they want to explore financing with a smaller down payment or a credit history that is still being rebuilt.
            </p>
            <p className="n-hero__actions">
              <a className="n-btn n-btn--primary" href={ctaUrl('getPreApproved', 'noir-fha')} rel="noopener">Get Pre-Approved</a>
              <a className="n-link n-link--light" href={ctaUrl('checkPricing', 'noir-fha')} rel="noopener">Check Pricing</a>
            </p>
          </div>
        </div>
        <PauseButton />
      </header>

      <TrustBar />

      <main id="main">
        <section className="n-section n-section--first">
          <div className="n-wrap n-article">
            <article>
              <h2>What is an FHA loan?</h2>
              <p>An FHA loan is a mortgage insured by the Federal Housing Administration. The insurance backs the lender, which is why guidelines can be more flexible than some other programs.</p>
              <p>In exchange, FHA loans carry mortgage insurance costs that become part of your monthly payment and upfront costs. FHA loans can be used to buy a primary residence and, in some cases, for certain refinance transactions.</p>

              <h2>Who is an FHA loan a good fit for?</h2>
              <p>An FHA loan can fit first-time and repeat buyers who want to compare options with a smaller down payment or a credit history that is still being rebuilt.</p>
              <p>Whether you qualify depends on the program guidelines and your finances. Your loan officer can walk through a side-by-side comparison using your actual numbers, so you are comparing real estimates and not generalities.</p>

              <h2>Does an FHA loan require mortgage insurance?</h2>
              <p>Yes, FHA loans include mortgage insurance. The amounts, and how long the insurance lasts, depend on the loan and current HUD rules. <Pending>[VERIFY WITH HUD: current premium amounts and duration]</Pending></p>
              <p>A useful question to ask: how would mortgage insurance change my monthly payment compared with a conventional loan, and would another program serve me better once my down payment or credit improves?</p>

              <h2>Does the home have to meet FHA standards?</h2>
              <p>Yes, FHA appraisals include property condition standards. A home that needs significant repairs may need the work completed first, or a different financing plan.</p>
              <p>Ask about this early when you tour homes in Henderson or Las Vegas, and bring your real estate agent into the conversation.</p>

              <h2>What documents should I gather?</h2>
              <p>Your loan officer will give you the exact list. In general, expect to provide identification, income documentation, and statements for your accounts.</p>
              <p>Gift funds are often allowed with proper documentation. Ask what is needed in your case.</p>

              <h2>What are the current FHA limits and requirements?</h2>
              <p>The limits and minimums change, so they are not published here until they are confirmed against official sources.</p>
              <ul className="n-list">
                <li><Pending>[VERIFY WITH HUD: FHA loan limits for Clark County]</Pending></li>
                <li><Pending>[VERIFY WITH HUD: minimum down payment and credit score guidelines]</Pending></li>
                <li><Pending>[VERIFY WITH SUNNYHILL: debt-to-income guidelines used for FHA loans]</Pending></li>
              </ul>
            </article>

            <aside className="n-aside" aria-label="Next steps">
              <div className="n-aside__cta n-dark">
                <h3>Talk with Nick</h3>
                <p>Call directly at <a className="n-link n-link--light" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>, or start with the tools below.</p>
                <a className="n-btn n-btn--primary" href={ctaUrl('getPreApproved', 'noir-fha-aside')} rel="noopener">Get Pre-Approved</a>
                <a className="n-link n-link--light" href={ctaUrl('checkPricing', 'noir-fha-aside')} rel="noopener">Check Pricing</a>
              </div>
              <div className="n-box">
                <h3>Related</h3>
                <ul>
                  <li><Link className="n-link" to="/loan-programs/va-loans">VA loans</Link></li>
                  <li><Link className="n-link" to="/loan-programs/first-time-buyer">First-time buyers</Link></li>
                  <li><Link className="n-link" to="/loan-programs/conventional-loans">Conventional loans</Link></li>
                  <li><Link className="n-link" to="/mortgage-calculator">Mortgage calculator</Link></li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="n-section" aria-labelledby="n-more-h">
          <div className="n-wrap" data-reveal>
            <p className="n-eyebrow">Keep reading</p>
            <h2 id="n-more-h">Compare your options.</h2>
            <ul className="n-rows n-rows--2">
              <Row to="/loan-programs/va-loans" title="VA loans" text="For eligible veterans, service members, and certain surviving spouses." />
              <Row to="/loan-programs/conventional-loans" title="Conventional loans" text="Fixed and adjustable options for buyers with established credit." />
              <Row to="/loan-programs/first-time-buyer" title="First-time buyers" text="The steps, the paperwork, and the questions worth asking early." />
            </ul>
          </div>
        </section>

        <section className="n-band n-dark" id="book" aria-labelledby="n-book-h">
          <div className="n-band__text">
            <div>
              <h2 id="n-book-h">Ready to talk it <em>through</em>?</h2>
              <p>Send a quick message. Bring your questions. I&apos;ll bring a plan.</p>
            </div>
          </div>
          <div className="n-band__form">
            <LeadForm page="noir-fha" heading="Talk with Nick" id="noir-lead" />
          </div>
        </section>
      </main>

      <NoirFooter />
      <NoirBar />
    </NoirRoot>
  );
}
