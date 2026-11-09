// The visitor's approximate state, asked for once, after the page has loaded and the browser is idle, so it never touches LCP.
// The static HTML is the same for everyone. Any failure (no function, no header, bad JSON, offline) quietly gives an empty string.
let pending;

const whenIdle = (fn) => (typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(fn, { timeout: 3000 }) : setTimeout(fn, 300));

export function guessRegion() {
  if (typeof window === 'undefined') return Promise.resolve('');
  if (!pending) {
    pending = new Promise((resolve) => {
      const run = () => {
        fetch('/api/geo', { cache: 'no-store', headers: { Accept: 'application/json' } })
          .then((r) => (r.ok ? r.json() : {}))
          .then((j) => resolve(j && typeof j.region === 'string' ? j.region.toUpperCase() : ''))
          .catch(() => resolve(''));
      };
      if (document.readyState === 'complete') whenIdle(run);
      else window.addEventListener('load', () => whenIdle(run), { once: true });
    });
  }
  return pending;
}
