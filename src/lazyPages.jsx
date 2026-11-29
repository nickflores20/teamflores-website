// Route-level code splitting that still prerenders. The server render imports these pages directly (entry-server.jsx registers them), so the
// static HTML is complete. In the browser, entry-client.jsx loads the current page's chunk BEFORE hydrating, so the first render is the same
// as the server's (no flash, no mismatch). Other split pages load when the visitor navigates to them, with the site frame shown meanwhile.
import { lazy, Suspense } from 'react';
import Page from './noir/Noir';

const LOADERS = {
  calc: () => import('./noir/CalcPages'),
  learn: () => import('./noir/Learn'),
  commercial: () => import('./noir/Commercial'),
  getstarted: () => import('./noir/GetStarted'),
};
// Which chunk each route kind needs.
const KIND_CHUNK = { calculators: 'calc', calc: 'calc', learn: 'learn', 'learn-article': 'learn', commercial: 'commercial', getstarted: 'getstarted' };
const cache = {};
// One lazy component per page, made once here (never during render).
const lazyOf = (chunk, name) => lazy(() => LOADERS[chunk]().then((mod) => { cache[chunk] = mod; return { default: mod[name] }; }));
const LAZIES = {
  'calc:CalculatorsHub': lazyOf('calc', 'CalculatorsHub'),
  'calc:CalcPage': lazyOf('calc', 'CalcPage'),
  'learn:LearnPage': lazyOf('learn', 'LearnPage'),
  'learn:LearnArticle': lazyOf('learn', 'LearnArticle'),
  'commercial:default': lazyOf('commercial', 'default'),
  'getstarted:default': lazyOf('getstarted', 'default'),
};

export const registerChunk = (chunk, mod) => { cache[chunk] = mod; };
export function preloadKind(kind) {
  const c = KIND_CHUNK[kind];
  if (!c || cache[c]) return Promise.resolve();
  return LOADERS[c]().then((m) => { cache[c] = m; }).catch(() => {});
}

const Waiting = () => <Page><div className="n-wrap" style={{ minHeight: '70vh' }} aria-busy="true" /></Page>;

export function SplitPage({ chunk, name = 'default', ...props }) {
  const m = cache[chunk];
  if (m) {
    const C = m[name];
    return <C {...props} />;
  }
  const L = LAZIES[`${chunk}:${name}`];
  return <Suspense fallback={<Waiting />}><L {...props} /></Suspense>;
}
