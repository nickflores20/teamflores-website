// Shared layout for Warm Noir content pages (loan pages, local pages).
// One H1, question H2s with the answer in the first sentence, visible text, one CTA card plus the form.
import { Link } from 'react-router-dom';
import { OFFICER, COMPANY } from '../config/site';
import { ctaUrl } from '../lib/cta';
import LeadForm from '../components/LeadForm';
import {
  NoirRoot, NoirHeader, PauseButton, HeroPhoto, TrustBar, Row, NoirFooter, NoirBar,
} from './Noir';

// Outbound link to an official source. Opens in a new tab.
export function Ext({ href, children }) {
  return <a className="n-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export const SOURCES = {
  hudFha: 'https://www.hud.gov/buying/loans',
  hudLimits: 'https://entp.hud.gov/idapp/html/hicostlook.cfm',
  hudCounselors: 'https://www.hud.gov/findacounselor',
  vaLoans: 'https://www.va.gov/housing-assistance/home-loans/',
  vaCoe: 'https://www.va.gov/housing-assistance/home-loans/how-to-request-coe/',
  vaFee: 'https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/',
  cfpbBuying: 'https://www.consumerfinance.gov/owning-a-home/',
  cfpbEstimate: 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/',
  nhd: 'https://housing.nv.gov/',
};

export default function NoirArticlePage({
  slug, h1, lead, crumbs, children, relatedHeading = 'Compare your options.', related = [], formHeading = 'Talk with Nick',
}) {
  return (
    <NoirRoot>
      <header className="n-hero n-hero--short n-dark">
        <HeroPhoto />
        <NoirHeader />
        <div className="n-hero__content">
          <div className="n-wrap">
            <nav className="n-crumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={c.label}>
                  {i > 0 && ' / '}
                  {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
                </span>
              ))}
            </nav>
            <h1>{h1}</h1>
            <p className="n-hero__lead">{lead}</p>
            <p className="n-hero__actions">
              <a className="n-btn n-btn--primary" href={ctaUrl('getPreApproved', slug)} rel="noopener">Get Pre-Approved</a>
              <a className="n-link n-link--light" href={ctaUrl('checkPricing', slug)} rel="noopener">Check Pricing</a>
            </p>
          </div>
        </div>
        <PauseButton />
      </header>

      <TrustBar />

      <main id="main">
        <section className="n-section n-section--first">
          <div className="n-wrap n-article">
            <article>{children}</article>

            <aside className="n-aside" aria-label="Next steps">
              <div className="n-aside__cta n-dark">
                <h3>Talk with Nick</h3>
                <p>Call directly at <a className="n-link n-link--light" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>, or start with the tools below.</p>
                <a className="n-btn n-btn--primary" href={ctaUrl('getPreApproved', `${slug}-aside`)} rel="noopener">Get Pre-Approved</a>
                <a className="n-link n-link--light" href={ctaUrl('checkPricing', `${slug}-aside`)} rel="noopener">Check Pricing</a>
              </div>
              <div className="n-box">
                <h3>About Nick</h3>
                <p style={{ fontSize: 15 }}>
                  {OFFICER.name} is a {OFFICER.title} at {COMPANY.name} (NMLS #{OFFICER.nmls}). Nick&apos;s goal is to create lasting
                  relationships with each of his clients so that he may continue providing excellent service for many years to come.
                </p>
                <p style={{ marginTop: 10, fontSize: 15 }}><Link className="n-link" to="/about">More about Nick</Link></p>
              </div>
            </aside>
          </div>
        </section>

        {related.length > 0 && (
          <section className="n-section" aria-labelledby="n-more-h">
            <div className="n-wrap" data-reveal>
              <p className="n-eyebrow">Keep reading</p>
              <h2 id="n-more-h">{relatedHeading}</h2>
              <ul className="n-rows n-rows--2">
                {related.map((r) => <Row key={r.to} {...r} />)}
              </ul>
            </div>
          </section>
        )}

        <section className="n-band n-dark" id="book" aria-labelledby="n-book-h">
          <div className="n-band__text">
            <div>
              <h2 id="n-book-h">Ready to talk it <em>through</em>?</h2>
              <p>Send a quick message. Bring your questions. I&apos;ll bring a plan.</p>
            </div>
          </div>
          <div className="n-band__form">
            <LeadForm page={slug} heading={formHeading} id="noir-lead" />
          </div>
        </section>
      </main>

      <NoirFooter />
      <NoirBar />
    </NoirRoot>
  );
}
