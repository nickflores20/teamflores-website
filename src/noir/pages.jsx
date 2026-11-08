// Page components. Every page is wrapped in <Page> (banner, top bar, footer with the contact block, sticky bar).
// Structure differs section to section on purpose (DESIGN.md): statement, link list, numbered prose, one large review.
import { Fragment, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Page, {
  useMounted,
  Pending, Ext, rich, PageHero, CtaActions, ContactBlock, PhotoSlot, ReviewAggregate, ReviewQuote, ReviewList, LoanReviews, Band,
  heroReview, visibleReviews, ZILLOW, READ_ON, formatDate,
} from './Noir';
import LeadForm from '../components/LeadForm';
import { OFFICER, COMPANY, NMLS_CONSUMER_ACCESS, ZILLOW_PROFILE, FOOTER_DISCLOSURE, EHO_STATEMENT, SHOW_HEADSHOT } from '../config/site';
import { Ridge, House, NevadaMap, StepList } from './visuals';
import { ctaUrl } from '../lib/cta';
import { ARTICLES, DRAFT_PAGES } from '../content/articles';
import { BANKRATE_PAGE } from '../content/reviews';
import { STATES } from '../content/states';

// Two-column list of links: a title and one line each. No cards, no arrows.
const Links = ({ items }) => (
  <ul className="n-links2">
    {items.map((r) => (
      <li key={r.to}>
        <Link to={r.to}>
          <span className="t">{r.title}</span>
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

// The headshot: AVIF and WebP at two sizes, the original JPG as the fallback. The file is 336 x 424, so it is never enlarged.
const Photo = ({ lazy: isLazy }) => (
  <figure className="n-photo">
    <picture>
      <source type="image/avif" srcSet="/brand_assets/nick-224.avif 224w, /brand_assets/nick-336.avif 336w" sizes="(min-width: 1024px) 336px, 224px" />
      <source type="image/webp" srcSet="/brand_assets/nick-224.webp 224w, /brand_assets/nick-336.webp 336w" sizes="(min-width: 1024px) 336px, 224px" />
      <img src="/brand_assets/nick.jpg" alt={`${OFFICER.name}, ${OFFICER.title} at ${COMPANY.name}, in a dark suit and tie`} width="336" height="424" {...(isLazy ? { loading: 'lazy', decoding: 'async' } : { fetchpriority: 'high' })} />
    </picture>
    <figcaption><Pending>NICK: replace with a high-resolution headshot</Pending></figcaption>
  </figure>
);

// ───────────────────────── Home ─────────────────────────
const WHAT = [
  { to: '/fha-loans', title: 'FHA loans', text: 'A program insured by the Federal Housing Administration. How it works and what to ask.' },
  { to: '/va-loans', title: 'VA loans', text: 'For eligible veterans, service members, and certain surviving spouses.' },
  { to: '/first-time-buyer', title: 'Buying your first home', text: 'The steps in order, and the questions worth asking early.' },
  { to: '/nevada-down-payment-assistance', title: 'Down payment help', text: 'What the Nevada Housing Division offers, and where to read the rules.' },
  { to: '/refinance', title: 'Refinancing', text: 'A new loan to replace your current one. When it makes sense and when it does not.' },
  { to: '/cash-out-refinance', title: 'Cash-out refinance', text: 'Borrowing against your home. The risks come first.' },
  { to: '/conventional-loans', title: 'Conventional loans', text: 'Fixed and adjustable loans without a government guarantee.' },
  { to: '/jumbo-loans', title: 'Jumbo loans', text: 'For loan amounts above the usual limit.' },
];

export function Home() {
  const quote = heroReview();
  return (
    <Page>
      <header className={`n-hero${SHOW_HEADSHOT ? ' n-hero--photo' : ''}`} data-hero>
        <div className="n-wrap n-hero__grid">
          <div>
            <h1>Home loans in Henderson and Las Vegas.</h1>
            <p className="n-hero__lead" data-hero-fade>
              I help people buy a home or refinance one. I explain each step in plain words, from the first call to closing.
            </p>
            <div data-hero-fade><CtaActions slug="home" pricing={false} /></div>
            <div className="n-voice" data-hero-fade>
              <ReviewQuote review={quote} note="One review from a client whose loan closed. Not every review is shown." />
            </div>
          </div>
          {SHOW_HEADSHOT && <Photo />}
        </div>
        <Ridge />
      </header>

      <section className="n-section n-section--rule" aria-labelledby="h-who">
        <div className="n-wrap"><div className="n-statement">
          <h2 id="h-who">Who is Nick?</h2>
          <p style={{ marginTop: 16 }}>
            Nick Flores Sr. is a {OFFICER.title} at {COMPANY.name}, NMLS #{OFFICER.nmls}. His office is in Henderson.{' '}
            <Pending>NICK: confirm the office is current</Pending>
          </p>
          <p>
            Nick&apos;s goal is to create lasting relationships with each of his clients so that he may continue providing excellent
            service for many years to come. <Link className="n-link" to="/about">More about Nick</Link>.
          </p>
          <p>
            He helps mostly in <Link className="n-link" to="/henderson-mortgage-loan-officer">Henderson</Link> and{' '}
            <Link className="n-link" to="/las-vegas-mortgage-loan-officer">Las Vegas</Link>. For other states, see{' '}
            <Link className="n-link" to="/where-we-lend">where we lend</Link>.
          </p>
          <PhotoSlot label="The office" note="A real photo of the Henderson office" />
        </div></div>
      </section>

      <section className="n-section n-section--rule" aria-labelledby="h-what">
        <div className="n-wrap">
          <h2 id="h-what">What can I help you with?</h2>
          <Links items={WHAT} />
        </div>
      </section>

      <section className="n-section n-section--rule" aria-labelledby="h-how">
        <div className="n-wrap n-split">
          <div className="n-split__head">
            <h2 id="h-how">What happens, step by step?</h2>
            <House />
          </div>
          <ol className="n-prose-steps">
            <li><strong>Talk.</strong> A short call or a message. You tell me what you want. I listen.</li>
            <li><strong>Plan.</strong> We look at your numbers together and go over your options.</li>
            <li><strong>Get pre-approved.</strong> A pre-approval is a lender&apos;s review of your information. It is not a commitment to lend.</li>
            <li><strong>Shop and make an offer.</strong> You work with your real estate agent. I stay in touch with both of you.</li>
            <li><strong>Underwriting and closing.</strong> Your file goes through underwriting. I tell you what I need before I need it.</li>
          </ol>
        </div>
      </section>

      <section className="n-section n-section--rule" aria-labelledby="h-rating">
        <div className="n-wrap"><div className="n-statement">
          <h2 id="h-rating">What do clients say?</h2>
          <div style={{ marginTop: 16 }}><ReviewAggregate /></div>
          <p>
            <Link className="n-link" to="/reviews">Read the reviews I could copy exactly</Link>, each with its date and a link to where it was posted.
          </p>
        </div></div>
      </section>

      <Band slug="home" heading="Ready to talk it through?" />
    </Page>
  );
}

// ───────────────────────── Article (loan and local pages) ─────────────────────────
export function ArticlePage({ slug, draft = false }) {
  const a = draft ? DRAFT_PAGES[slug] : ARTICLES[slug];
  return (
    <Page>
      <PageHero crumbs={a.crumbs || [{ label: 'Home', to: '/' }, { label: 'Draft' }]} h1={a.h1} lead={a.lead} slug={slug} />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article">
          <article>
            {a.sections.map((s) => (
              <Fragment key={s.h}>
                <h2>{s.h}</h2>
                <Blocks blocks={s.blocks} steps={/steps/i.test(s.h)} />
              </Fragment>
            ))}
          </article>
          <aside className="n-aside" aria-label="Next steps">
            <h3>Talk with Nick</h3>
            <p>Call directly at <a className="n-link" href={OFFICER.phoneHref}>{OFFICER.phoneDisplay}</a>, or start with the tools below.</p>
            <div className="n-stack">
              <a className="n-link" href={ctaUrl('getPreApproved', `${slug}-aside`)} rel="noopener">Get Pre-Approved</a>
              <a className="n-link" href={ctaUrl('checkPricing', `${slug}-aside`)} rel="noopener">Check Pricing</a>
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
      {a.reviews && <LoanReviews {...a.reviews} />}
      {a.related && (
        <section className="n-section n-section--rule" aria-labelledby="h-more">
          <div className="n-wrap">
            <h2 id="h-more">What else should I read?</h2>
            <Links items={a.related} />
          </div>
        </section>
      )}
      <Band slug={slug} />
    </Page>
  );
}

// ───────────────────────── About ─────────────────────────
export function About() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]} h1="About Nick Flores Sr." lead={`${OFFICER.title} at ${COMPANY.name}, helping home buyers and homeowners in Henderson and Las Vegas, Nevada.`} slug="about" />
      <section className="n-section n-section--rule">
        <div className={SHOW_HEADSHOT ? 'n-wrap n-split' : 'n-wrap'}>
          {SHOW_HEADSHOT && <div className="n-split__head"><Photo lazy /></div>}
          <div className="n-article" style={{ display: 'block', maxWidth: 720 }}>
            <h2>Who is Nick Flores Sr.?</h2>
            <p>
              Nick Flores Sr. is a {OFFICER.title} at {COMPANY.name}. His NMLS ID is {OFFICER.nmls}. His office is in Henderson.{' '}
              <Pending>NICK: confirm the office and his exact title wording with SunnyHill compliance</Pending>
            </p>
            <p>
              Nick&apos;s goal is to create lasting relationships with each of his clients so that he may continue providing excellent
              service for many years to come.
            </p>
            <p><Pending>NICK: his background in his own words. No years of experience until he confirms them.</Pending></p>

            <h2>What does Nick help with?</h2>
            <p>His bio lists these specialties:</p>
            <ul className="n-list">
              <li>VA loans</li>
              <li>Cash-out refinance</li>
              <li>Buying a home</li>
              <li>First-time buyers</li>
              <li>New builds and credit rebuilds</li>
            </ul>
            <p><Pending>NICK: confirm this list, and say whether vacation homes and reverse mortgages should be added</Pending></p>

            <h2>Where is Nick licensed?</h2>
            <p>
              Nick&apos;s license list is being checked against NMLS Consumer Access. Until that is done, this site does not list his
              states. See <Link className="n-link" to="/where-we-lend">where we lend</Link>, or look him up yourself by NMLS ID{' '}
              {OFFICER.nmls} on <Ext href={NMLS_CONSUMER_ACCESS}>NMLS Consumer Access</Ext>.
            </p>

            <h2>What do clients say?</h2>
            <p>
              Nick&apos;s Zillow profile shows {ZILLOW.rating} out of 5 from {ZILLOW.count} reviews (read {formatDate(READ_ON)}). Read them
              on <Ext href={ZILLOW_PROFILE}>Zillow</Ext>, or see <Link className="n-link" to="/reviews">the reviews page</Link>.
            </p>

            <h2>How do I reach Nick?</h2>
            <ContactBlock />
            <PhotoSlot label="A client closing" note="A real photo from a closing, with the client's permission" />
          </div>
        </div>
      </section>
      <Band slug="about" heading="Have a question for Nick?" />
    </Page>
  );
}

// ───────────────────────── Contact ─────────────────────────
export function Contact() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} h1="Contact Nick Flores Sr." lead="Call, email, or send a short message. Nick will follow up." slug="contact" />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-split">
          <div className="n-split__head"><h2>How do I reach Nick?</h2></div>
          <div>
            <ContactBlock />
            <p style={{ marginTop: 20 }}>Hours: <Pending>NICK: office hours</Pending></p>
            <p>
              Please do not send your Social Security number, bank numbers, or other sensitive details by email or through the form.
              Nick will tell you how to share documents safely.
            </p>
            <p>
              Ready to start? <a className="n-link" href={ctaUrl('getPreApproved', 'contact-body')} rel="noopener">Get Pre-Approved</a>,{' '}
              <a className="n-link" href={ctaUrl('startApplication', 'contact-body')} rel="noopener">Start Application</a>, or{' '}
              <a className="n-link" href={ctaUrl('checkPricing', 'contact-body')} rel="noopener">Check Pricing</a>.
            </p>
          </div>
        </div>
      </section>
      <section className="n-section n-section--rule"><div className="n-wrap" style={{ maxWidth: 720 }}><LeadForm page="contact" heading="Send a message" id="contact-form" /></div></section>
    </Page>
  );
}

// ───────────────────────── Reviews ─────────────────────────
export function Reviews() {
  const list = visibleReviews();
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Reviews' }]} h1="Reviews of Nick Flores Sr." lead="These are reviews from Zillow and Bankrate. Each has a date and a link to its source. Newest first." />
      <section className="n-section n-section--rule">
        <div className="n-wrap">
          <ReviewAggregate />
          <ReviewList reviews={list} />
        </div>
      </section>
      <section className="n-section n-section--rule" aria-labelledby="h-about-reviews">
        <div className="n-wrap n-article" style={{ display: 'block' }}>
          <h2 id="h-about-reviews">What should I know about these reviews?</h2>
          <ul className="n-list">
            <li>Not every review is shown. Zillow lists {ZILLOW.count} for Nick. I could read {ZILLOW.readInFull} in full on {formatDate(READ_ON)}. <Pending>NICK: add the rest from Zillow</Pending></li>
            <li>Bankrate lists 17 reviews for SunnyHill Financial, the company. Only a review that names Nick is shown here. See the <Ext href={BANKRATE_PAGE}>Bankrate page</Ext>.</li>
            <li>Reviews that are about other loan officers are not used.</li>
            <li>Review text is copied exactly as the source shows it. Nothing is shortened or reworded.</li>
            <li>Reviews are opinions of the people who wrote them. They are not a promise of any result, rate, or approval.</li>
            <li><Pending>COMPLIANCE: approve showing third-party reviews, and check the Zillow and Bankrate terms for displaying them</Pending></li>
          </ul>
        </div>
      </section>
      <Band slug="reviews" />
    </Page>
  );
}

// ───────────────────────── Where we lend ─────────────────────────
export function WhereWeLend() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Where we lend' }]} h1="Where do you lend?" lead="Nick helps home buyers and homeowners in Henderson and Las Vegas, Nevada. Other states are listed only after they are checked." slug="where-we-lend" />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article" style={{ display: 'block' }}>
          <h2>Which states is Nick licensed in?</h2>
          <p>
            Licenses are listed by state, one state at a time, and only after each one is checked on{' '}
            <Ext href={NMLS_CONSUMER_ACCESS}>NMLS Consumer Access</Ext> for NMLS ID {OFFICER.nmls}. That check is not finished, so this
            page does not list any state yet.
          </p>
          <p>
            You can look Nick up yourself. Search NMLS ID {OFFICER.nmls} on NMLS Consumer Access. You can look up {COMPANY.legalName}{' '}
            by NMLS ID {COMPANY.nmls} the same way.
          </p>
          <p>
            <Pending>COMPLIANCE: read NMLS Consumer Access for NMLS 422150 by hand and set each state to verified in src/content/states.js. A page is built for each verified state.</Pending>
          </p>
          <h2>Where do you help today?</h2>
          <ul className="n-list">
            <li><Link className="n-link" to="/henderson-mortgage-loan-officer">Henderson, Nevada</Link></li>
            <li><Link className="n-link" to="/las-vegas-mortgage-loan-officer">Las Vegas, Nevada</Link></li>
          </ul>
          <p style={{ marginTop: 16 }}><Pending>NICK: confirm these are the places he is licensed to help, and which other states to add</Pending></p>
          <figure className="n-mapfig">
            <NevadaMap />
            <figcaption>
              Nevada, drawn from its border corners and not to scale. The dot is Henderson, where the office is. No state is shaded until its license has been checked on NMLS Consumer Access.
            </figcaption>
          </figure>
        </div>
      </section>
      <Band slug="where-we-lend" />
    </Page>
  );
}

// ───────────────────────── One page per verified state (none yet) ─────────────────────────
export function StatePage({ code }) {
  const rows = STATES.filter((s) => s.state === code && s.verified);
  const name = rows[0] ? rows[0].name.replace(/ \(.*\)/, '') : code;
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Where we lend', to: '/where-we-lend' }, { label: name }]} h1={`Home loans in ${name}`} lead={`Licenses for ${name}, checked on NMLS Consumer Access.`} slug={`state-${code.toLowerCase()}`} />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article" style={{ display: 'block' }}>
          <h2>What are the licenses for {name}?</h2>
          <ul className="n-list">
            {rows.map((r) => (
              <li key={r.scope + r.licenseNumber}>
                {r.scope === 'individual' ? `${OFFICER.name}, NMLS #${OFFICER.nmls}` : `${COMPANY.legalName}, NMLS #${COMPANY.nmls}`}: {r.licenseType}, number {r.licenseNumber}, status {r.status}.{' '}
                <Ext href={r.source}>NMLS Consumer Access</Ext>
                {r.regulatorLink && <> and <Ext href={r.regulatorLink}>{r.regulator}</Ext></>}
              </li>
            ))}
          </ul>
          <h2>What disclosures does {name} require?</h2>
          <p><Pending>COMPLIANCE: required {name} disclosures, copied from the regulator</Pending></p>
        </div>
      </section>
      <Band slug={`state-${code.toLowerCase()}`} />
    </Page>
  );
}

// ───────────────────────── Privacy and disclosures ─────────────────────────
export function Legal() {
  return (
    <Page>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy and disclosures' }]} h1="Privacy and disclosures" lead="How this website handles your information, and important notices about licensing and loan products." />
      <section className="n-section n-section--rule">
        <div className="n-wrap n-article" style={{ display: 'block', maxWidth: 760 }}>
          <p><Pending>COMPLIANCE: this page is a draft and needs review by SunnyHill Financial compliance and legal before launch</Pending></p>
          <h2>What information does this site collect?</h2>
          <p>
            When you send the contact form, we collect your name, phone number, email address, ZIP code or city, your goal, and any
            optional note you choose to write. We use it to respond to your inquiry. It is sent to {OFFICER.name} and {COMPANY.name}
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
          <p>This website does not currently use advertising cookies. <Pending>COMPLIANCE: update this if analytics or tracking tools are added</Pending></p>
          <p>Links to other sites, including the pricing and application pages, are governed by those sites&apos; own privacy policies. <Pending>COMPLIANCE: link to the SunnyHill Financial privacy policy</Pending></p>

          <h2>Who is licensed, and where can I check?</h2>
          <p>
            {OFFICER.name}, {OFFICER.title}, {COMPANY.name}, NMLS #{OFFICER.nmls}. {COMPANY.legalName}, NMLS #{COMPANY.nmls}. Check
            license information on <Ext href={NMLS_CONSUMER_ACCESS}>NMLS Consumer Access</Ext>.
          </p>
          <p><Pending>COMPLIANCE: state license numbers and state disclosures, added only after each state is checked on NMLS Consumer Access</Pending></p>
          <p><Pending>COMPLIANCE: Texas complaint notice (7 TAC 80.200(b)), paste the approved text if Texas is named</Pending></p>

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
          <p>{EHO_STATEMENT}.</p>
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
      {/* Static text so crawlers and AI search can read what the calculator does, even before JavaScript runs. */}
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
          <h2>What does the calculator leave out?</h2>
          <p>It does not show closing costs, HOA dues, or your actual loan terms, which depend on the loan program, your finances, the property, and underwriting approval.</p>
        </div>
      </section>
      <section className="n-calc">
        <ClientOnly fallback={<div style={{ minHeight: 480, padding: '64px 24px' }}>Loading calculator...</div>}>
          <MortgageCalculator />
        </ClientOnly>
      </section>
      <Band slug="calculator" heading="Want numbers for your own situation?" text="A calculator only tests assumptions. Talk with Nick about real options." />
    </Page>
  );
}

// ───────────────────────── 404 ─────────────────────────
export function NotFound() {
  return (
    <Page>
      <PageHero h1="Page not found" lead="That page may have moved. Try one of these." />
      <section className="n-section n-section--rule">
        <div className="n-wrap">
          <Links items={[
            { to: '/', title: 'Home', text: 'Start here.' },
            { to: '/fha-loans', title: 'FHA loans', text: 'How FHA loans work.' },
            { to: '/va-loans', title: 'VA loans', text: 'How VA loans work.' },
            { to: '/first-time-buyer', title: 'First-time buyers', text: 'The steps from first call to closing.' },
            { to: '/mortgage-calculator', title: 'Calculator', text: 'An educational estimate.' },
            { to: '/contact', title: 'Contact', text: 'Call, email, or send a message.' },
          ]} />
        </div>
      </section>
    </Page>
  );
}
