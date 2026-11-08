// The map drawing itself. Loaded as its own chunk, only when the map is about to be seen (see UsMap.jsx).
// Every state is drawn gray. Licensed states get a second shape on top that fades in: Nick's states one by one (dark green),
// then the states only SunnyHill Financial is licensed in (hatched). Reduced motion shows the finished map with no motion.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MAP_STATES, MAP_VIEWBOX } from '../content/us-map.generated';

export default function UsMapSvg({ groups, links, onInfo }) {
  const refs = useRef({});
  const svg = useRef(null);
  // Reduced motion (or no IntersectionObserver) shows the finished map right away. This chunk only loads in the browser.
  const [seen, setSeen] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window));
  useEffect(() => {
    const el = svg.current;
    if (!el || seen) return undefined;
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  const move = (i, dir) => {
    const next = MAP_STATES[(i + dir + MAP_STATES.length) % MAP_STATES.length];
    const el = refs.current[next.code];
    if (el) el.focus();
  };
  const onKey = (i) => (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(i, 1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(i, -1); }
  };
  const nickCount = MAP_STATES.filter((s) => groups[s.code] === 'nick').length;
  let n = 0;
  let c = 0;
  // Nick's states fill in one by one (45ms apart), then the company-only states follow (12ms apart). The whole thing ends in under a second.
  const delayOf = (g) => (g === 'nick' ? 45 * n++ : 100 + nickCount * 45 + 12 * c++);

  return (
    <svg ref={svg} className={seen ? 'is-seen' : ''} viewBox={MAP_VIEWBOX} role="group" aria-label="Map of the United States. Dark green states are where Nick Flores is licensed. Hatched states are where only SunnyHill Financial is licensed. Gray states are neither. Use the arrow keys to move between states." onMouseLeave={() => onInfo(null)}>
      <defs>
        <pattern id="n-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#E3F1D9" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="#1E771E" strokeWidth="2.2" />
        </pattern>
      </defs>
      <g aria-hidden="true">{MAP_STATES.map((s) => <path key={`b-${s.code}`} className="n-usmap__base" d={s.d} />)}</g>
      {MAP_STATES.map((s) => {
        const g = groups[s.code];
        if (g === 'none') return null;
        return <path key={`o-${s.code}`} className={`n-usmap__over is-${g}`} d={s.d} style={{ transitionDelay: `${delayOf(g)}ms` }} aria-hidden="true" />;
      })}
      {MAP_STATES.map((s, i) => {
        const g = groups[s.code];
        const common = {
          ref: (el) => { refs.current[s.code] = el; },
          className: `n-usmap__s is-${g}`,
          tabIndex: i === 0 ? 0 : -1,
          onMouseEnter: () => onInfo(s),
          onFocus: () => onInfo(s),
          onBlur: () => onInfo(null),
          onKeyDown: onKey(i),
        };
        const label = `${s.name}, ${g === 'nick' ? 'Nick Flores is licensed' : g === 'company' ? 'only SunnyHill Financial is licensed' : 'not licensed'}`;
        if (links[s.code]) {
          return (
            <Link key={s.code} to={links[s.code]} aria-label={`${label}. Open the ${s.name} page.`} {...common}><path d={s.d} /></Link>
          );
        }
        return <path key={s.code} d={s.d} role="img" aria-label={label} {...common} />;
      })}
    </svg>
  );
}
