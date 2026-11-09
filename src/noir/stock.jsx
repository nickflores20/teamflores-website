// Stock photos. Which photo goes on which page is decided here; the files and their sources come from scripts/make-stock.mjs (STOCK-IMAGES.md,
// ASSETS.md). A page whose photo is not in src/content/stock.json simply shows no photo, so every page looks finished either way.
// Photos are never captioned as a real place, never put next to reviews, and never called clients.
import manifest from '../content/stock.json';

// Loan page headers rotate through rooms and exteriors. The two aerials go on the state pages and Where we lend only, so a photo is never taken for a particular town.
export const PAGE_STOCK = {
  'buy-a-home': 'hero',
  'first-time-buyer': 'key-hand',
  'down-payment-help': 'front-door',
  'fha-loans': 'countryside',
  'va-loans': 'front-door',
  'conventional-loans': 'kitchen-white',
  'jumbo-loans': 'living-room-blue',
  refinance: 'countryside',
  'rate-and-term-refinance': 'front-door',
  'va-refinance': 'kitchen',
  'cash-out-refinance': 'living-room',
};

const SIZES = {
  hero: '(min-width: 1024px) 50vw, 100vw',
  wide: '(min-width: 1200px) 1104px, 100vw',
  tile: '(min-width: 1024px) 360px, (min-width: 768px) 33vw, 100vw',
  portrait: '(min-width: 1024px) 480px, 100vw',
  bg: '100vw',
};

// kind: hero (5:4), wide (21:9), tile (4:3), portrait (4:5), bg (16:9). Only kinds exported for that photo exist.
export function Stock({ slot, kind = 'wide', className = '', eager = false, fetchHigh = false, sizes: sizesProp }) {
  const m = slot && manifest[slot];
  const spec = m && m.kinds && m.kinds[kind];
  if (!spec) return null;
  const set = (ext) => spec.widths.map((w) => `/stock/${slot}-${kind}-${w}.${ext} ${w}w`).join(', ');
  const sizes = sizesProp || SIZES[kind];
  const largest = spec.widths[spec.widths.length - 1];
  return (
    <picture className={`n-stock n-stock--${kind}${className ? ` ${className}` : ''}`}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/stock/${slot}-${kind}-${largest}.webp`}
        alt={m.alt}
        width={spec.w}
        height={spec.h}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...(fetchHigh ? { fetchpriority: 'high' } : {})}
      />
    </picture>
  );
}

export const hasStock = (slot, kind) => Boolean(manifest[slot] && manifest[slot].kinds && manifest[slot].kinds[kind]);

// The page-header photo is cropped to 4:3 in CSS, so use whichever exported kind exists for the slot.
export const headerKind = (slot) => ['tile', 'hero', 'portrait', 'wide'].find((k) => hasStock(slot, k));
