// The two head helpers the browser needs on client-side navigation. The full schema builder (seo.js) runs only in the prerender,
// so the client bundle does not carry every page's schema text.
import { ALLOW_INDEXING, SITE_URL } from '../config/site';

export const canonicalFor = (path) => `${SITE_URL}${path === '/' ? '/' : path}`;
export const robotsContent = (route) =>
  ALLOW_INDEXING && !route.noindexAlways ? 'index, follow' : 'noindex, nofollow';
