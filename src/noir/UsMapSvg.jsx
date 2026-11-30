// The map drawing itself. Loaded as its own chunk, only when the map is about to be seen (see UsMap.jsx).
// Every state is drawn gray. Licensed states get a second shape on top that fades in: Nick's states one by one (dark green),
// then the states only SunnyHill Financial is licensed in (hatched). Nick's states fill outward from Nevada, nearest first. Hover and focus lift a
// state a few pixels. Click, Enter or Space picks a state (UsMap shows a small panel for it). Reduced motion shows the finished map with no motion.
import { useEffect, useRef, useState } from 'react';
import { MAP_STATES, MAP_VIEWBOX } from '../content/us-map.generated';

// decorative: a small, still picture with one state highlighted (the state pages). No hit layer, no fill-in, no motion, one image label.
export default function UsMapSvg({ groups, onInfo = () => {}, onPick = () => {}, decorative = false, label = '' }) {
  const refs = useRef({});
  const [lift, setLift] = useState(null);
  const [order, setOrder] = useState(null);
  const svg = useRef(null);
  // Reduced motion (or no IntersectionObserver) shows the finished map right away. This chunk only loads in the browser.
  const [seen, setSeen] = useState(() => decorative || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window));
  useEffect(() => {
    const el = svg.current;
    if (!el || seen) return undefined;
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  // Fill order: Nick's states by distance from Nevada (measured from each state's drawn box), then the others. Measured once, in the browser.
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const mid = {};
    el.querySelectorAll('.n-usmap__base').forEach((pth, k) => {
      const b = pth.getBBox();
      mid[MAP_STATES[k].code] = [b.x + b.width / 2, b.y + b.height / 2];
    });
    const nv = mid.NV;
    if (!nv) return;
    const dist = (c) => Math.hypot(mid[c][0] - nv[0], mid[c][1] - nv[1]);
    const lit = MAP_STATES.map((st) => st.code).filter((c) => groups[c] === 'nick').sort((a, b) => dist(a) - dist(b));
    const rest = MAP_STATES.map((st) => st.code).filter((c) => groups[c] === 'company').sort((a, b) => dist(a) - dist(b));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- measured from the DOM after it is drawn
    setOrder({ lit, rest });
  }, [groups]);

  const move = (i, dir) => {
    const next = MAP_STATES[(i + dir + MAP_STATES.length) % MAP_STATES.length];
    const el = refs.current[next.code];
    if (el) el.focus();
  };
  const onKey = (i) => (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(i, 1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(i, -1); }
  };
  // Nick's states fill in 70ms apart starting with Nevada, then the company-only states follow 14ms apart. The whole thing ends in about a second.
  const delayOf = (code, g) => {
    if (!order) return 0;
    if (g === 'nick') return 70 * Math.max(0, order.lit.indexOf(code));
    return 140 + order.lit.length * 70 + 14 * Math.max(0, order.rest.indexOf(code));
  };

  return (
    <svg ref={svg} className={seen ? 'is-seen' : ''} viewBox={MAP_VIEWBOX} role={decorative ? 'img' : 'group'} aria-label={decorative ? label : 'Map of the United States. Dark green states are where Nick Flores is licensed. The state with a dotted green outline is where he operates under Temporary Authority. Hatched states are where only SunnyHill Financial is licensed. Gray states are neither. Use the arrow keys to move between states.'} onMouseLeave={() => onInfo(null)}>
      <defs>
        <pattern id="n-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#E3F1D9" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="#1E771E" strokeWidth="2.2" />
        </pattern>
      </defs>
      <g aria-hidden="true">{MAP_STATES.map((s) => <path key={`b-${s.code}`} className={`n-usmap__base${lift === s.code ? ' is-lift' : ''}`} d={s.d} />)}</g>
      {['company', 'nick', 'temporary'].map((grp) => (
        <g key={grp} className={grp === 'nick' ? 'n-usmap__nickg' : undefined}>
          {MAP_STATES.filter((s) => groups[s.code] === grp).map((s) => (
            <path key={`o-${s.code}`} className={`n-usmap__over is-${grp}${lift === s.code ? ' is-lift' : ''}`} d={s.d} style={{ '--d': `${delayOf(s.code, grp)}ms` }} aria-hidden="true" />
          ))}
        </g>
      ))}
      {!decorative && MAP_STATES.map((s, i) => {
        const g = groups[s.code];
        const label = `${s.name}, ${g === 'nick' ? 'Nick Flores is licensed' : g === 'temporary' ? 'Nick Flores operates under Temporary Authority' : g === 'company' ? 'only SunnyHill Financial is licensed' : 'not licensed'}. Press Enter for details.`;
        const on = () => { onInfo(s); setLift(s.code); };
        const off = () => setLift((v) => (v === s.code ? null : v));
        return (
          <path
            key={s.code}
            d={s.d}
            ref={(el) => { refs.current[s.code] = el; }}
            data-code={s.code}
            className={`n-usmap__s is-${g}`}
            role="button"
            aria-label={label}
            tabIndex={i === 0 ? 0 : -1}
            onMouseEnter={on}
            onFocus={on}
            onBlur={() => { onInfo(null); off(); }}
            onMouseLeave={off}
            onClick={() => onPick(s)}
            onKeyDown={(e) => { onKey(i)(e); if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(s); } }}
          />
        );
      })}
      {/* Temporary Authority: the dotted outline on top of every border, so no neighbor's edge hides it. */}
      <g aria-hidden="true">{MAP_STATES.filter((s) => groups[s.code] === 'temporary').map((s) => <path key={`t-${s.code}`} className="n-usmap__taline" d={s.d} />)}</g>
    </svg>
  );
}
