// The home hero photos. Change a slot name here to swap an image; no code changes needed.
// Every slot name is a key in src/content/stock.json (made by scripts/make-stock.mjs from assets/stock-inbox/sources.json).
// main: the large house photo (needs a "hero" shape). small: two people photos that overlap its lower edge (need a "square" shape).
// People photos are lifestyle only: never next to reviews, never in Meet Nick, never captioned as clients.
export const HERO_PHOTOS = {
  main: 'hero',
  small: ['people-keys', 'people-seniors'],
};
