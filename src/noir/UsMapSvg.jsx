// The map drawing itself. Loaded as its own chunk, only when the map is about to be seen (see UsMap.jsx).
import { useRef } from 'react';
import { MAP_STATES, MAP_VIEWBOX } from '../content/us-map.generated';

export default function UsMapSvg({ lit, onInfo }) {
  const refs = useRef({});
  const move = (i, dir) => {
    const next = MAP_STATES[(i + dir + MAP_STATES.length) % MAP_STATES.length];
    const el = refs.current[next.code];
    if (el) el.focus();
  };
  const onKey = (i) => (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(i, 1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(i, -1); }
  };
  return (
    <svg viewBox={MAP_VIEWBOX} role="group" aria-label="Map of the United States. Only states with a verified license are shaded green. Use the arrow keys to move between states." onMouseLeave={() => onInfo(null)}>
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
            onMouseEnter={() => onInfo(s)}
            onFocus={() => onInfo(s)}
            onBlur={() => onInfo(null)}
            onKeyDown={onKey(i)}
          />
        );
      })}
    </svg>
  );
}
