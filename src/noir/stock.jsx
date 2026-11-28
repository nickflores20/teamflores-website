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
// Sharpness rule: the file the browser picks must be at least 1.5 times the width the photo is shown at (2 times for the home hero). The sizes
// attribute is the shown width, scaled by that factor (media conditions are left alone), so the browser asks for a big enough file.
export const oversize = (sizes, f = 1.5) => sizes.replace(/(\d+(?:\.\d+)?)(px|vw)/g, (m, n, u, off, str) => (/width:\s*$/.test(str.slice(0, off)) ? m : `${Math.round(Number(n) * f)}${u}`));

// The home hero: twice its width on desktop (50vw shown, so 100vw asked); on phones the plain width, because the phone's pixel ratio already
// gives at least twice the CSS width. The preload in src/lib/seo.js uses this same string, so the browser fetches one file, once.
export const HERO_SIZES = '(min-width: 1024px) 100vw, 100vw';

export function Stock({ slot, kind = 'wide', className = '', eager = false, fetchHigh = false, sizes: sizesProp, sharp = 1.5 }) {
  const m = slot && manifest[slot];
  const spec = m && m.kinds && m.kinds[kind];
  if (!spec) return null;
  const set = (ext) => spec.widths.map((w) => `/stock/${slot}-${kind}-${w}.${ext} ${w}w`).join(', ');
  const sizes = oversize(sizesProp || SIZES[kind], sharp);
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
