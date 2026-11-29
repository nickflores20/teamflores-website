import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { registerChunk } from './lazyPages';
import * as CalcPages from './noir/CalcPages';
import * as Learn from './noir/Learn';
import * as Commercial from './noir/Commercial';
import * as GetStarted from './noir/GetStarted';

// The prerender renders every page in full: the split pages are imported here and registered, so nothing waits on a chunk.
registerChunk('calc', CalcPages);
registerChunk('learn', Learn);
registerChunk('commercial', Commercial);
registerChunk('getstarted', GetStarted);
import { ROUTES, NOT_FOUND_ROUTE, REDIRECTS } from './config/routes';
import { buildHeadTags } from './lib/seo';
import { ALLOW_INDEXING, SITE_LIVE, MOCK_APPROVED, SITE_URL, PLACEHOLDER_SITE_URL } from './config/site';

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}

export { ROUTES, NOT_FOUND_ROUTE, REDIRECTS, buildHeadTags, ALLOW_INDEXING, SITE_LIVE, MOCK_APPROVED, SITE_URL, PLACEHOLDER_SITE_URL };
