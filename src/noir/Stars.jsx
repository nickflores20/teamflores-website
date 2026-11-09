// One star component for the whole site. SVG stars, sun yellow filled (with a darker outline so they hold 3:1 on white), light gray empty,
// and a visually hidden sentence for screen readers ("5 out of 5 stars"). Fills fractionally (4.83 shows 4 and 83 percent of a fifth).
// It only ever shows a number it is handed from the review's source (review-ratings.json or the live Zillow aggregate). It never makes one up.
const STAR = 'M12 2.6l2.8 6 6.5.8-4.8 4.5 1.3 6.5L12 17l-5.8 3.4 1.3-6.5L2.7 9.4l6.5-.8z';

const Row = ({ kind }) => (
  <svg viewBox="0 0 120 24" aria-hidden="true" focusable="false" className={`n-stars__${kind}`}>
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={STAR} transform={`translate(${i * 24} 0)`} />)}
  </svg>
);

export const starsText = ({ value, scale = 5, source }) => {
  if (scale === 5) return `${value} out of 5 stars`;
  const five = Math.round((value / scale) * 50) / 10;
  return `${value} out of ${scale}${source ? ` on ${source}` : ''}, which is ${five} out of 5 stars`;
};

export default function Stars({ value, scale = 5, source, large = false }) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0 || n > scale) return null;
  const pct = Math.round((n / scale) * 1000) / 10;
  return (
    <span className={`n-stars${large ? ' n-stars--lg' : ''}`} style={{ '--p': `${pct}%` }}>
      <Row kind="off" />
      <Row kind="on" />
      <span className="n-sr">{starsText({ value: n, scale, source })}</span>
    </span>
  );
}
