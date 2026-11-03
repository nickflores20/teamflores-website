import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Hero, Container, Section } from '../components/Section';
import Verify from '../components/Verify';
import CtaButtons from '../components/CtaButtons';
import { PUBLISHED_PROGRAMS } from '../content/programs';

const MortgageCalculator = lazy(() => import('../components/MortgageCalculator'));

// The calculator is client-only so the heavy chart code stays out of the prerendered HTML.
function ClientOnly({ children, fallback }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? <Suspense fallback={fallback}>{children}</Suspense> : fallback;
}

export default function CalculatorPage() {
  return (
    <>
      <Hero
        eyebrow="Educational estimate only"
        h1="Mortgage Payment Calculator"
        lead="Explore how price, down payment, and term can change an estimated monthly payment. This is an educational estimate only. It is not a rate quote, an offer, or a commitment to lend."
        page="calculator"
      />

      {/* Static text so crawlers and AI search can read what the calculator does, even before JavaScript runs. */}
      <Section tone="white">
        <div className="max-w-[720px] grid gap-8">
          <div>
            <h2 style={{ color: '#1A3E61' }}>How is a monthly mortgage payment calculated?</h2>
            <p className="mt-3">A monthly mortgage payment is made of principal and interest on the loan, plus property taxes, homeowners insurance, and sometimes mortgage insurance or HOA dues.</p>
            <p className="mt-3">The calculator below uses the numbers you enter. It is an educational estimate only, not a rate quote, an offer, or a commitment to lend.</p>
          </div>
          <div>
            <h2 style={{ color: '#1A3E61' }}>What does an example payment look like?</h2>
            <p className="mt-3">Example only: a $450,000 home with $90,000 down is a $360,000 loan. With a 30-year term and an example interest rate of 6% (an assumption, not an available rate), principal and interest come to about $2,158 per month. Adding $400 per month for property tax and $100 for homeowners insurance gives about $2,658 per month. Your own numbers will differ.</p>
            <p className="mt-3"><Verify>WITH COMPLIANCE: example figures and disclaimer wording</Verify></p>
          </div>
          <div>
            <h2 style={{ color: '#1A3E61' }}>What does the calculator leave out?</h2>
            <p className="mt-3">It does not show closing costs, HOA dues, or your actual loan terms, which depend on the loan program, your finances, the property, and underwriting approval.</p>
          </div>
        </div>
      </Section>

      <section className="section-sand">
        <ClientOnly fallback={<div style={{ minHeight: 480 }} className="px-4 py-16 text-center">Loading calculator...</div>}>
          <MortgageCalculator />
        </ClientOnly>
      </section>

      <section className="section-navy">
        <Container className="py-14">
          <h2 className="text-white">Want numbers based on your situation?</h2>
          <p className="mt-3 max-w-2xl" style={{ color: '#E3EAF2' }}>
            The calculator uses assumptions you enter yourself. Actual terms depend on your loan program, finances, and property, and are subject to underwriting approval.
          </p>
          <CtaButtons page="calculator" className="mt-6" />
          <p className="mt-8 text-base" style={{ color: '#E3EAF2' }}>
            Learn about:{' '}
            {PUBLISHED_PROGRAMS.map((p, i) => (
              <span key={p.slug}>
                <Link to={`/${p.slug}`} className="link-inline">{p.name}</Link>
                {i < PUBLISHED_PROGRAMS.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </p>
        </Container>
      </section>
    </>
  );
}
