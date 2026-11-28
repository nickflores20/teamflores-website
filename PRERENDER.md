# Prerender

Every public page is complete HTML before any JavaScript runs: title, meta description, canonical, H1, body text, internal links, FAQ text and
JSON-LD. Search engines and AI crawlers that do not run JavaScript read the same page a visitor sees. React then hydrates the same markup in the
browser (no layout flash, no hydration warning, no doubled content).

The dev server (`npm run dev`, port 3000) is different: it serves an empty shell and renders in the browser. To see what crawlers see, build and
look at `dist/` (or run the checks below).

## How it works

`npm run build` runs four steps:

1. `vite build`: the browser bundle. A small Vite plugin (`stripMarkers` in `vite.config.js`) cuts every internal `[[VERIFY]]` note out of the
   code, so none reaches the browser.
2. `vite build --ssr src/entry-server.jsx`: the same app compiled for Node, notes kept.
3. `node scripts/prerender.mjs`: for every route in `src/config/routes.js` it renders the page with React's `renderToString`, puts the head tags
   from `src/lib/seo.js` (title, description, canonical, robots, Open Graph, JSON-LD, preloads) into `dist/index.html`, and writes
   `dist/<route>/index.html`. It also writes `dist/404.html`. Before writing, it lists every `[[VERIFY]]` note (for `npm run verify:list` and the
   launch guard) and strips them, along with any HTML comment that is not React's own text separator. It fails the build on: not exactly one H1,
   a long or duplicate title or description on an indexable page, a broken or redirected internal link, `vercel.json` redirects out of sync,
   and (when `SITE_LIVE=true`) mock mode or any `[[VERIFY]]` left.
4. `node scripts/check-dist.mjs`: fails if `[[`, `VERIFY`, `TODO`, `waiting on` or `DESIGN.md` is anywhere in `dist`.

Not prerendered: `/api/*` (serverless functions). Routes marked `noindexAlways` are still prerendered (so a direct visit works) but are linked
from nowhere and left out of the sitemap. Robots, noindex and the launch guard work exactly as before: with `SITE_LIVE` unset every page is
noindex and `robots.txt` disallows everything. `sitemap.xml` (indexable pages only) and `robots.launch.txt` are written on every build.

Parts that only make sense in a browser (the calculator, the two tools, the map drawing, the header video, the location suggestion) render a
static fallback in the HTML and load after hydration. Their pages still carry full text.

## Add a route

1. Add it to `ROUTES` in `src/config/routes.js` (path, kind, title under 60 characters, description under 155).
2. If it is a new kind of page, add its component to `elementFor` in `src/App.jsx`.
3. Run `npm run build`. The page appears at `dist/<path>/index.html`, and the build fails if it breaks a rule above.
4. Link to it from somewhere (menu, footer, a list or a related page), or the 3-click check in `npm run check:ui` fails.

## Checks

- `node scripts/with-server.mjs 3200 -- node scripts/check-prerender.mjs`: fetches 12 routes as raw HTML (title, description, canonical, one H1,
  over 300 characters of text, internal links, JSON-LD, key text), opens them with JavaScript off (H1 and key text visible), and opens them with
  JavaScript on (no hydration warning, no doubled content).
- `scripts/audit-site.mjs` loads every route at three widths and counts console errors (hydration errors included).
