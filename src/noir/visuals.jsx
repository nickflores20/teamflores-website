// Small custom visuals, drawn as inline SVG in the site colors. Decorative and static: hidden from screen readers, no animation.
import { Fragment } from 'react';
import { verifiedStateCodes } from '../content/states';

// Hand-drawn style ridge line. A generic desert skyline, not a real landmark.
export function Ridge() {
  return (
    <svg className="n-ridge" viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <path className="n-ridge__back" d="M0 96 C60 92 90 70 150 74 S230 62 290 40 S380 22 430 48 S520 78 580 66 S660 30 720 36 S800 70 860 62 S960 24 1030 40 S1130 82 1200 70" />
      <path className="n-ridge__front" d="M0 128 C70 122 120 104 190 108 S300 126 360 112 S470 84 540 96 S640 124 720 118 S850 94 930 104 S1070 128 1200 112" />
      <path className="n-ridge__sun" d="M1090 68 a24 24 0 0 1 48 0" />
    </svg>
  );
}

// Nevada, drawn from its border corners (approximate, not to scale). The Henderson dot marks the office city.
// A state is filled only when it is verified in src/content/states.js. Nothing is verified yet, so nothing is filled.
export function NevadaMap() {
  const verified = verifiedStateCodes().includes('NV');
  return (
    <svg className={`n-map${verified ? ' is-verified' : ''}`} viewBox="-6 -6 482 712" role="img" aria-label="Outline of Nevada with a dot for Henderson in the south">
      <path className="n-map__outline" d="M0 0 H469.6 V581 L414.5 598 L428 683 L423 700 L0 300 Z" />
      <circle className="n-map__dot" cx="391" cy="596" r="15" />
    </svg>
  );
}

// Numbered steps joined by a thin line.
export function StepList({ items, render }) {
  return (
    <ol className="n-steps">
      {items.map((x, i) => <li key={i}><Fragment>{render(x)}</Fragment></li>)}
    </ol>
  );
}
