// Small custom visuals, drawn as inline SVG in the site colors. Decorative: hidden from screen readers.
// Every stroke has pathLength=1, so "drawing" is a stroke-dashoffset change from 1 to 0.
// The full drawing is what the static HTML shows. Hiding it before the draw is done in CSS, only when motion is allowed.
import { Fragment } from 'react';
import { verifiedStateCodes } from '../content/states';

// Hand-drawn style ridge line for the home hero. A generic desert skyline, not a real landmark.
export function Ridge() {
  return (
    <svg className="n-ridge" viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <path className="n-gsap-draw n-ridge__back" pathLength="1" d="M0 96 C60 92 90 70 150 74 S230 62 290 40 S380 22 430 48 S520 78 580 66 S660 30 720 36 S800 70 860 62 S960 24 1030 40 S1130 82 1200 70" />
      <path className="n-gsap-draw n-ridge__front" pathLength="1" d="M0 128 C70 122 120 104 190 108 S300 126 360 112 S470 84 540 96 S640 124 720 118 S850 94 930 104 S1070 128 1200 112" />
      <path className="n-gsap-draw n-ridge__sun" pathLength="1" d="M1090 68 a24 24 0 0 1 48 0" />
    </svg>
  );
}

// A plain house outline that draws itself as the steps scroll past.
export function House() {
  return (
    <svg className="n-house" viewBox="0 0 220 180" aria-hidden="true" focusable="false" data-house>
      <path className="n-gsap-draw" pathLength="1" d="M10 168 H210" />
      <path className="n-gsap-draw" pathLength="1" d="M40 168 V86 L110 34 L180 86 V168" />
      <path className="n-gsap-draw" pathLength="1" d="M28 92 L110 26 L192 92" />
      <path className="n-gsap-draw" pathLength="1" d="M146 52 V30 H162 V66" />
      <path className="n-gsap-draw" pathLength="1" d="M140 112 H168 V136 H140 Z M154 112 V136 M140 124 H168" />
      <path className="n-gsap-draw n-house__door" pathLength="1" d="M96 168 V122 H124 V168" />
    </svg>
  );
}

// Nevada, drawn from its border corners (approximate, not to scale). The Henderson dot marks the office city.
// A state is filled only when it is verified in src/content/states.js. Nothing is verified yet, so nothing is filled.
export function NevadaMap() {
  const verified = verifiedStateCodes().includes('NV');
  return (
    <svg className={`n-map${verified ? ' is-verified' : ''}`} viewBox="-6 -6 482 712" role="img" aria-label="Outline of Nevada with a dot for Henderson in the south" data-draw>
      <path className="n-io-draw n-map__outline" pathLength="1" d="M0 0 H469.6 V581 L414.5 598 L428 683 L423 700 L0 300 Z" />
      <circle className="n-map__dot" cx="391" cy="596" r="15" />
    </svg>
  );
}

// A thin line from one step to the next. Each step draws its own segment as it comes into view.
export function StepList({ items, render }) {
  return (
    <ol className="n-steps">
      {items.map((x, i) => (
        <li key={i} data-draw>
          {i < items.length - 1 && (
            <svg className="n-stepline" viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path className="n-io-draw" pathLength="1" d="M1 0 V100" />
            </svg>
          )}
          <Fragment>{render(x)}</Fragment>
        </li>
      ))}
    </ol>
  );
}
