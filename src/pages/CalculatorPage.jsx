import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Hero, Container, Section } from '../components/Section';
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
            <h2 style={{ color: '#1A3E61' }}>What do I enter in the calculator?</h2>
            <p className="mt-3">You enter a home price, a down payment, and a loan term. You also enter an interest rate of your own choosing, plus your estimates for property tax, homeowners insurance, and mortgage insurance.</p>
            <p className="mt-3">Nothing is filled in for you as a real rate. Whatever you type is an assumption you are testing.</p>
          </div>
          <div>
            <h2 style={{ color: '#1A3E61' }}>What does the result mean?</h2>
            <p className="mt-3">The result is an estimate of a monthly payment and of how a loan balance changes over time, based only on the numbers you entered. It is an educational estimate, not a quote.</p>
            <p className="mt-3">Real payments depend on the loan program, your finances, the property, and underwriting approval. Talk with a loan officer before you rely on any estimate.</p>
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
