// U.S. license map. Static SVG drawn from src/content/us-map.generated.js (built by scripts/build-us-map.mjs, no map library at runtime).
// A state is lit ONLY when a row for it has verified: true in src/content/states.js. Every other state stays neutral gray.
// Nothing here marks a state as licensed on its own. Turn a state on by following VERIFY-STATES.md.
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MAP_STATES, MAP_VIEWBOX } from '../content/us-map.generated';
import { STATES } from '../content/states';
import { NMLS_CONSUMER_ACCESS, OFFICER, COMPANY } from '../config/site';

const verifiedRows = () => STATES.filter((s) => s.verified);

function statusFor(code, name) {
  const rows = verifiedRows().filter((r) => r.state === code);
  if (rows.length) return { on: true, text: `${name}: license verified on NMLS Consumer Access.` };
  return { on: false, text: `${name}: not verified as licensed. Call Nick to confirm.` };
}

export default function UsMap({ compact = false }) {
  const [active, setActive] = useState(null);
  const refs = useRef({});
  const lit = new Set(verifiedRows().map((r) => r.state));
  const info = active ? statusFor(active.code, active.name) : null;
  const move = (i, dir) => {
    const next = MAP_STATES[(i + dir + MAP_STATES.length) % MAP_STATES.length];
    const el = refs.current[next.code];
    if (el) el.focus();
  };
  const onKey = (i) => (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(i, 1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(i, -1); }
  };
  const verified = verifiedRows();
  const names = [...new Set(verified.map((r) => r.state))].map((c) => MAP_STATES.find((s) => s.code === c)).filter(Boolean);
  return (
    <div className={`n-usmap${compact ? ' is-compact' : ''}`}>
      <svg viewBox={MAP_VIEWBOX} role="group" aria-label="Map of the United States. Only states with a verified license are shaded green. Use the arrow keys to move between states." onMouseLeave={() => setActive(null)}>
        {MAP_STATES.map((s, i) => {
          const on = lit.has(s.code);
          return (
            <path
              key={s.code}
              ref={(el) => { refs.current[s.code] = el; }}
              d={s.d}
              className={on ? 'is-on' : ''}
              tabIndex={i === 0 ? 0 : -1}
              role="img"
              aria-label={`${s.name}, ${on ? 'license verified' : 'not verified as licensed'}`}
              onMouseEnter={() => setActive(s)}
              onFocus={() => setActive(s)}
              onBlur={() => setActive(null)}
              onKeyDown={onKey(i)}
            />
          );
        })}
      </svg>
      <p className="n-usmap__info" aria-live="polite">{info ? info.text : 'Hover over or move to a state to see its status.'}</p>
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
