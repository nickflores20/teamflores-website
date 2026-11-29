// LeyLine Lending brand pieces shared by the commercial page, the home page band and the loan page strip. The logo shows only once the
// supplied file has been converted (scripts/make-leyline-logo.mjs writes src/content/leyline-logo.json); it is never drawn or recreated.
import { Link } from 'react-router-dom';
import LOGO from '../content/leyline-logo.json';

export const LEYLINE = { name: 'LeyLine Lending', tagline: 'Capital for Complex Transactions.', line: ['Debt', 'Equity', 'Structured Capital'] };
// Nick approved this wording (2026-11-28); use it exactly. SunnyHill compliance sign-off is pending (VERIFY-LIST.md). Commercial pages only:
// $250M never appears on a residential page (scripts/check-seo.mjs checks it), and the disclaimer sentence goes wherever $250M appears.
export const LEYLINE_SIZE = 'For institutional projects, our typical starting point is $250M, with no predetermined maximum transaction size. Other commercial real estate opportunities may also be considered through different financing channels. All financing is subject to project-specific review, capital partner requirements, underwriting, and availability.';
export const LEYLINE_SIZE_DISCLAIMER = 'All financing is subject to project-specific review, capital partner requirements, underwriting, and availability.';

export function LeyLineLogo({ className = '' }) {
  if (!LOGO.src) return null;
  return <img className={className} src={LOGO.src} srcSet={LOGO.srcSet || undefined} sizes={`${LOGO.width}px`} alt="LeyLine Lending logo" width={LOGO.width} height={LOGO.height} loading="eager" decoding="async" />;
}

// The navy and gold strip used on the home page and the loan pages to point to LeyLine Lending.
export function LeyLineBanner({ variant = 'small' }) {
  if (variant === 'home') {
    return (
      <section className="n-section n-ll n-ll__homeband" aria-labelledby="h-ll-band">
        <div className="n-wrap n-ll__bandin">
          <div>
            <LeyLineLogo className="n-ll__logo n-ll__logo--sm" />
            <p className="n-eyebrow" aria-hidden="true">Commercial</p>
            <h2 id="h-ll-band">Commercial &amp; Institutional Financing through LeyLine Lending</h2>
            <ul className="n-ll__bullets">
              <li>Data centers and infrastructure</li>
              <li>Construction and development</li>
              <li>CRE acquisitions and refinancing</li>
            </ul>
          </div>
          <Link className="n-btn n-ll__btn n-ll__btn--gold" to="/commercial-financing">Learn more<span className="n-sr"> about commercial financing with LeyLine Lending</span></Link>
        </div>
      </section>
    );
  }
  return (
    <aside className="n-ll n-ll__strip" aria-label="Commercial financing">
      <div className="n-wrap n-ll__stripin">
        <p>Financing a commercial project? LeyLine Lending handles commercial real estate, construction, and data centers.</p>
        <Link className="n-ll__more" to="/commercial-financing">Learn more<span className="n-sr"> about LeyLine Lending</span></Link>
      </div>
    </aside>
  );
}
