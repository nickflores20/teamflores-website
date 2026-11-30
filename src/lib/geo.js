// The visitor's approximate state and city, asked for once, after the page has loaded and the browser is idle, so it never touches LCP.
// The static HTML is the same for everyone (Google included). Any failure (no function, no header, outside the US, bad JSON, offline)
// quietly gives {}. Nothing is stored. No browser location prompt.
let pending;

const whenIdle = (fn) => (typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(fn, { timeout: 3000 }) : setTimeout(fn, 300));

export function guessGeo() {
  if (typeof window === 'undefined') return Promise.resolve({});
  if (!pending) {
    pending = new Promise((resolve) => {
      const run = () => {
        fetch('/api/geo', { cache: 'no-store', headers: { Accept: 'application/json' } })
          .then((r) => (r.ok ? r.json() : {}))
          .then((j) => {
            const state = j && typeof j.state === 'string' && /^[A-Za-z]{2}$/.test(j.state) ? j.state.toUpperCase() : '';
            const city = state && j && typeof j.city === 'string' ? j.city.slice(0, 60) : '';
            resolve(state ? { state, city } : {});
          })
          .catch(() => resolve({}));
      };
      if (document.readyState === 'complete') whenIdle(run);
      else window.addEventListener('load', () => whenIdle(run), { once: true });
    });
  }
  return pending;
}

export const guessRegion = () => guessGeo().then((g) => g.state || '');
