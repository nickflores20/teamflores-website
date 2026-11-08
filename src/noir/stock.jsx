// Stock photos. Which photo goes on which page is decided here; the files and their sources come from scripts/make-stock.mjs (STOCK-IMAGES.md).
// A page whose photo is not in src/content/stock.json simply shows no photo, so every page looks finished either way.
import manifest from '../content/stock.json';

export const PAGE_STOCK = {
  'first-time-buyer': 'boxes', 'nevada-down-payment-assistance': 'keys', 'fha-loans': 'suburban-house', 'va-loans': 'street', 'va-refinance': 'street',
  'conventional-loans': 'front-door', 'jumbo-loans': 'desert-house', refinance: 'kitchen', 'rate-and-term-refinance': 'kitchen', 'cash-out-refinance': 'front-door',
  'henderson-mortgage-loan-officer': 'hills', 'las-vegas-mortgage-loan-officer': 'desert-house',
};

export function Stock({ slot, kind = 'banner', className = '', eager = false }) {
  const m = slot && manifest[slot];
  if (!m) return null;
  const spec = m[kind];
  const set = (ext) => spec.widths.map((w) => `/stock/${slot}-${kind}-${w}.${ext} ${w}w`).join(', ');
  const sizes = kind === 'banner' ? '(min-width: 1200px) 1104px, 100vw' : '(min-width: 768px) 320px, 100vw';
  const largest = spec.widths[spec.widths.length - 1];
  return (
    <picture className={`n-stock n-stock--${kind}${className ? ` ${className}` : ''}`}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img src={`/stock/${slot}-${kind}-${largest}.webp`} alt={m.alt} width={spec.w} height={spec.h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  );
}
