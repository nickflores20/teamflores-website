// The state page header picture, drawn in code: the state's own outline (from the U.S. map data) standing on a green hill, with the small sun
// from the brand motif behind it. One picture per state, nothing borrowed, nothing that could be taken for a real place. It does not move.
import { STATE_SHAPES } from '../content/state-shapes.generated';
import { stateName } from '../content/states';

export default function StateArt({ code }) {
  const shape = STATE_SHAPES[code];
  if (!shape) return null;
  const [x0, y0, x1, y1] = shape.box;
  const w = x1 - x0;
  const h = y1 - y0;
  // fit the outline into a 200 x 170 area, standing on the hill (its lowest point just into the back hill)
  const s = Math.min(200 / w, 170 / h);
  const tx = 165 - (x0 + w / 2) * s;
  const ty = 238 - y1 * s;
  return (
    <div className="n-stateart">
      <svg viewBox="0 0 400 300" role="img" aria-label={`An outline of ${stateName(code)} on a green hill under a rising sun`} focusable="false">
        <rect width="400" height="300" fill="#F1EFEB" />
        <circle cx="322" cy="92" r="42" fill="#FAC03B" />
        <path d="M-10 236 C 90 196, 220 196, 410 228 L 410 310 L -10 310 Z" fill="#73C13F" />
        <path d="M-10 262 C 120 222, 270 226, 410 254 L 410 310 L -10 310 Z" fill="#1E771E" />
        <g transform={`translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(4)})`}>
          <path d={shape.d} fill="#103714" stroke="#FFFFFF" strokeWidth={2.4 / s} strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
