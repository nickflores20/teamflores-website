import { Link } from 'react-router-dom';
import { OFFICER } from '../config/site';
import { ctaUrl } from '../lib/cta';
import LeadForm from '../components/LeadForm';
import {
  NoirRoot, NoirHeader, PauseButton, HeroPhoto, TrustBar, Row, NoirFooter, NoirBar, Pending,
} from './Noir';

export default function NoirHome() {
  return (
    <NoirRoot>
      <header className="n-hero n-dark" id="top">
        <HeroPhoto />
        <NoirHeader />
        <div className="n-hero__content">
          <div className="n-wrap">
            <p className="n-eyebrow n-eyebrow--dark">{OFFICER.title} · Henderson and Las Vegas</p>
            <h1>Your home loan, explained <em>clearly</em>.</h1>
            <p className="n-hero__lead">
              I&apos;m Nick. I walk you through each step in plain words<span className="n-desk">, so you can make your next move with confidence</span>.
            </p>
            <p className="n-hero__actions">
              <a className="n-btn n-btn--primary" href={ctaUrl('getPreApproved', 'noir-home')} rel="noopener">Get Pre-Approved</a>
              <a className="n-link n-link--light" href={ctaUrl('checkPricing', 'noir-home')} rel="noopener">Check Pricing</a>
            </p>
            <p className="n-hero__id">{OFFICER.name} · {OFFICER.title} · NMLS #{OFFICER.nmls}</p>
          </div>
        </div>
        <PauseButton />
      </header>

      <TrustBar />

      <main id="main">
        <section className="n-section n-section--first" aria-labelledby="n-about-h">
          <div className="n-wrap n-about" data-reveal>
            <figure className="n-about__photo" style={{ margin: 0 }}>
              <img src="/brand_assets/nick.webp" alt="Portrait of Nick Flores Sr., Division Director at SunnyHill Financial" width="480" height="600" loading="lazy" />
            </figure>
            <div className="n-about__text">
              <p className="n-eyebrow">About</p>
              <h2 id="n-about-h">A calm, clear path to your <em>next home</em>.</h2>
              <p>I work with home buyers and homeowners across the Las Vegas valley. <Pending>[ONE SHORT LINE ABOUT YOUR BACKGROUND OR WHY YOU DO THIS WORK]</Pending></p>
              <p>You get one person, from the first call to closing.<span className="n-desk"> I explain each step and answer your questions.</span></p>
              <p>No pressure. No jargon. Just a plan you understand.</p>
              <p><Link className="n-link" to="/about">Read my story</Link></p>
            </div>
          </div>
        </section>

        <section className="n-section" id="how" aria-labelledby="n-how-h">
          <div className="n-wrap" data-reveal>
            <p className="n-eyebrow">How I help</p>
            <h2 id="n-how-h">Ways I can guide <em>you</em>.</h2>
            <ul className="n-rows">
              <Row to="/preview-noir/fha-loans" num="01" title="FHA loans" text="A common option for buyers who want to explore a smaller down payment or a credit history that is still being rebuilt." />
              <Row to="/loan-programs/va-loans" num="02" title="VA loans" text="A home financing benefit for eligible veterans, service members, and certain surviving spouses." />
              <Row to="/loan-programs/first-time-buyer" num="03" title="First-time buyers" text="A simple roadmap from the first call to closing, with the questions worth asking early." />
              <Row to="/loan-programs/refinance" num="04" title="Refinancing" text="We look at your goals and your current loan, then talk through whether a change makes sense." />
            </ul>
          </div>
        </section>

        <section className="n-section" id="process" aria-labelledby="n-process-h">
          <div className="n-wrap" data-reveal>
            <p className="n-eyebrow">Process</p>
            <h2 id="n-process-h">Four simple steps.</h2>
            <ol className="n-steps">
              <li><span className="n-steps__num">01</span><h3>Talk</h3><p>A short call. You tell me what you want. I listen.</p></li>
              <li><span className="n-steps__num">02</span><h3>Plan</h3><p>We look at your numbers together and lay out your options.</p></li>
              <li><span className="n-steps__num">03</span><h3>Apply</h3><p>I guide you through the paperwork, one step at a time.</p></li>
              <li><span className="n-steps__num">04</span><h3>Close</h3><p>I keep you updated until you have the keys.</p></li>
            </ol>
          </div>
        </section>

        <section className="n-break n-dark" aria-label="A home loan is a big step">
          <img src="/assets/noir/hero-dusk-home.webp" alt="" width="2000" height="1116" loading="lazy" />
          <div className="n-break__shade" aria-hidden="true" />
          <div className="n-wrap n-break__in" data-reveal>
            <p className="n-break__line">A home loan is a big step. You should never feel <em>rushed</em>.</p>
          </div>
        </section>

        <section className="n-section" id="areas" aria-labelledby="n-areas-h">
          <div className="n-wrap n-areas" data-reveal>
            <div className="n-areas__intro">
              <p className="n-eyebrow">Areas</p>
              <h2 id="n-areas-h">Local to Henderson and <em>Las Vegas</em>.</h2>
              <p>I work with neighbors across the valley. <Pending>[CONFIRM THE AREAS YOU LEND IN]</Pending></p>
            </div>
            <div className="n-areas__lists">
              <div>
                <h3 className="n-areas__h">Henderson</h3>
                <ul className="n-plain"><li>Green Valley</li><li>Anthem</li><li>Seven Hills</li><li>Inspirada</li><li>Lake Las Vegas</li><li>Downtown Henderson</li></ul>
              </div>
              <div>
                <h3 className="n-areas__h">Las Vegas</h3>
                <ul className="n-plain"><li>Southern Highlands</li><li>Summerlin</li><li>Centennial Hills</li><li>Mountain&apos;s Edge</li><li>Enterprise</li><li>Downtown Las Vegas</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="n-section" id="learn" aria-labelledby="n-learn-h">
          <div className="n-wrap" data-reveal>
            <p className="n-eyebrow">Learn</p>
            <h2 id="n-learn-h">Plain answers to common questions.</h2>
            <ul className="n-rows n-rows--2">
              <Row to="/mortgage-calculator" title="How might my payment look?" text="An educational estimate you can run yourself. Not a rate quote." />
              <Row to="/loan-programs/first-time-buyer" title="Buying your first home?" text="The steps, the paperwork, and the questions worth asking early." />
              <Row to="/loan-programs/refinance" title="Thinking about a refinance?" text="What to consider before you make the call." />
            </ul>
          </div>
        </section>

        <section className="n-band n-dark" id="book" aria-labelledby="n-book-h">
          <div className="n-band__text">
            <div data-reveal>
              <h2 id="n-book-h">Ready to talk it <em>through</em>?</h2>
              <p>Send a quick message. Bring your questions. I&apos;ll bring a plan.</p>
              <p><a className="n-btn n-btn--primary" href={ctaUrl('getPreApproved', 'noir-band')} rel="noopener">Get Pre-Approved</a></p>
            </div>
          </div>
          <div className="n-band__form">
            <LeadForm page="noir-home" heading="Talk with Nick" id="noir-lead" />
          </div>
        </section>
      </main>

      <NoirFooter />
      <NoirBar />
    </NoirRoot>
  );
}
