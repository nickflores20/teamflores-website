// U.S. license map. A state is shaded ONLY when a row for it has verified: true in src/content/states.js. Every other state stays
// neutral gray. Nothing here marks a state as licensed on its own. Turn a state on by following VERIFY-STATES.md.
// The drawing (UsMapSvg) is a separate chunk that loads when the map is near the screen. The status line and the plain list
// of licensed states are in the page itself.
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { STATES } from '../content/states';
import { US_STATES } from '../content/us-state-names.generated';
import { NMLS_CONSUMER_ACCESS, OFFICER, COMPANY } from '../config/site';

const UsMapSvg = lazy(() => import('./UsMapSvg'));
const verifiedRows = () => STATES.filter((s) => s.verified);

export default function UsMap({ compact = false }) {
  const [active, setActive] = useState(null);
  const [near, setNear] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window));
  const box = useRef(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '600px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const lit = new Set(verifiedRows().map((r) => r.state));
  const names = [...lit].map((c) => US_STATES.find((s) => s.code === c)).filter(Boolean);
  const info = active ? (lit.has(active.code) ? `${active.name}: license verified on NMLS Consumer Access.` : `${active.name}: not verified as licensed. Call Nick to confirm.`) : null;
  return (
    <div className={`n-usmap${compact ? ' is-compact' : ''}`}>
      <div className="n-usmap__map" ref={box}>
        {near && <Suspense fallback={null}><UsMapSvg lit={lit} onInfo={setActive} /></Suspense>}
      </div>
      <p className="n-usmap__info" aria-live="polite">{info || 'Hover over or move to a state to see its status.'}</p>
      <div className="n-usmap__list">
        <h3>Licensed states</h3>
        {names.length ? (
          <ul className="n-list">
            {names.map((s) => <li key={s.code}>{s.name}: license verified on NMLS Consumer Access.</li>)}
          </ul>
        ) : (
          <p>No state is listed yet. A state is shaded and listed here only after its license has been checked on NMLS Consumer Access.</p>
        )}
        <p>
          Check current licenses on <a className="n-link" href={NMLS_CONSUMER_ACCESS} target="_blank" rel="noopener noreferrer">NMLS Consumer Access</a>
          {' '}(Nick: NMLS #{OFFICER.nmls}. {COMPANY.name}: NMLS #{COMPANY.nmls}).
          {compact && <> <Link className="n-link" to="/where-we-lend">Where we lend</Link>.</>}
        </p>
      </div>
    </div>
  );
}
