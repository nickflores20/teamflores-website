// Build-time prerender. Runs after `vite build` (client) and `vite build --ssr`.
// Writes dist/<route>/index.html for every route, plus 404.html, sitemap.xml, robots.txt and robots.launch.txt.
// Also fails the build on: not exactly one H1, title over 60 or description over 155 characters on
// indexable pages, duplicate titles or descriptions, broken or redirected internal links, and
// vercel.json redirects that are out of sync with src/config/routes.js (run `SYNC_VERCEL=1 npm run build` to rewrite).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');

const {
  render, ROUTES, NOT_FOUND_ROUTE, REDIRECTS, buildHeadTags, ALLOW_INDEXING, SITE_LIVE, MOCK_APPROVED, SITE_URL, PLACEHOLDER_SITE_URL,
} = await import(pathToFileURL(serverEntry).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->') || !template.includes('<!--head-tags-->')) {
  throw new Error('dist/index.html is missing the prerender placeholders.');
}

const write = (file, contents) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents);
};

const problems = [];
const warnings = [];
const pages = [];

function build(route, renderUrl, outFile) {
  const html = template
    .replace('<!--head-tags-->', buildHeadTags(route))
    .replace('<!--app-html-->', render(renderUrl));
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${route.path}: expected 1 <h1>, found ${h1s}`);
  write(outFile, clean(html));
  pages.push({ route, html });
}

// Internal notes never ship. The server render still contains every [[VERIFY]] note (so they can be listed and guarded, below); the file that is
// written has them cut out, along with any HTML comment that is not React's own text separator.
function clean(html) {
  return html
    // A removed note leaves an empty comment in its place, so the text on each side stays a separate text node (as the browser render expects).
    .replace(/<span class="n-pending"[^>]*>[\s\S]*?<\/span>/g, '<!-- -->')
    .replace(/\[\[VERIFY[^\]]*\]\]/g, '')
    .replace(/<!--(?! -->)(?!\/?\$)[\s\S]*?-->/g, '');
}

for (const route of ROUTES) {
  const out = route.path === '/' ? path.join(dist, 'index.html') : path.join(dist, route.path, 'index.html');
  build(route, route.path, out);
}
build(NOT_FOUND_ROUTE, '/__not-found__', path.join(dist, '404.html'));

// ---- every [[VERIFY]] note, by page, for npm run verify:list (a file outside dist, never served)
{
  const tags = [];
  for (const { route, html } of pages) {
    if (route === NOT_FOUND_ROUTE) continue;
    for (const m of html.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, '').matchAll(/\[\[VERIFY:\s*([^\]]*?)\]\]/g)) tags.push({ page: route.path, text: m[1] });
  }
  fs.mkdirSync(path.join(root, '.cache'), { recursive: true });
  fs.writeFileSync(path.join(root, '.cache', 'verify-tags.json'), JSON.stringify(tags, null, 1));
}

// ---- launch guard. SITE_LIVE=true must never ship a mockup or an unresolved [[VERIFY]] tag.
// Tags stay in the HTML even when mock mode hides them on screen, so this scan sees every one.
if (SITE_LIVE) {
  if (MOCK_APPROVED) problems.push('LAUNCH GUARD: SITE_LIVE=true but VITE_MOCK_APPROVED is on. Build with VITE_MOCK_APPROVED=false (see MOCKUP-MODE.md).');
  const found = new Map();
  for (const { route, html } of pages) {
    for (const m of html.replace(/<!-- -->/g, '').matchAll(/\[\[VERIFY:[^\]]*\]\]/g)) {
      const t = m[0].replace(/\s+/g, ' ');
      if (!found.has(t)) found.set(t, new Set());
      found.get(t).add(route.path);
    }
  }
  if (found.size) {
    problems.push(`LAUNCH GUARD: SITE_LIVE=true but ${found.size} different [[VERIFY]] tags remain. Clear them first (npm run verify:list shows who answers each):`);
    for (const [t, ps] of found) problems.push(`  ${t}  (${[...ps].slice(0, 3).join(', ')}${ps.size > 3 ? `, +${ps.size - 3} more` : ''})`);
  }
}

// ---- SEO length and uniqueness checks (indexable pages fail the build, drafts only warn)
const seenTitles = new Map();
const seenDescs = new Map();
for (const { route } of pages) {
  const list = route.noindexAlways ? warnings : problems;
  if (route.title.length > 60) list.push(`${route.path}: title is ${route.title.length} characters (max 60)`);
  if (route.description.length > 155) list.push(`${route.path}: description is ${route.description.length} characters (max 155)`);
  if (!route.noindexAlways) {
    if (seenTitles.has(route.title)) problems.push(`${route.path}: duplicate title (also ${seenTitles.get(route.title)})`);
    if (seenDescs.has(route.description)) problems.push(`${route.path}: duplicate description (also ${seenDescs.get(route.description)})`);
    seenTitles.set(route.title, route.path);
    seenDescs.set(route.description, route.path);
  }
}

// ---- internal link check: every href must be a real route or an existing file, never a redirect source
const routePaths = new Set(ROUTES.map((r) => r.path));
const redirectSources = new Set(REDIRECTS.map((r) => r.from));
for (const { route, html } of pages) {
  const body = html.slice(html.indexOf('<div id="root">'));
  for (const m of body.matchAll(/href="(\/[^"#?]*)/g)) {
    const raw = m[1];
    if (raw.startsWith('/api/')) continue;
    const p = raw.length > 1 ? raw.replace(/\/$/, '') : raw;
    if (/\.\w+$/.test(p)) {
      if (!fs.existsSync(path.join(dist, p))) problems.push(`${route.path}: missing file ${p}`);
    } else if (redirectSources.has(p)) {
      problems.push(`${route.path}: links to redirected URL ${p}, link to the final URL instead`);
    } else if (!routePaths.has(p)) {
      problems.push(`${route.path}: broken internal link ${p}`);
    }
  }
}

// ---- vercel.json redirects must match src/config/routes.js
// www.teamfloreslending.com always goes to the non-www address (one main version), then the page redirects.
const WWW = { source: '/:path*', has: [{ type: 'host', value: 'www.teamfloreslending.com' }], destination: 'https://teamfloreslending.com/:path*', permanent: true };
const wanted = [WWW, ...REDIRECTS.map((r) => ({ source: r.from, destination: r.to, permanent: true }))];
const vercelPath = path.join(root, 'vercel.json');
const vercel = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
const key = (r) => `${r.source}>${r.destination}>${r.permanent}>${JSON.stringify(r.has || null)}`;
const have = new Set((vercel.redirects || []).map(key));
const same = wanted.length === have.size && wanted.every((r) => have.has(key(r)));
if (!same) {
  if (process.env.SYNC_VERCEL === '1') {
    write(vercelPath, JSON.stringify({ cleanUrls: true, trailingSlash: false, redirects: wanted }, null, 2) + '\n');
    console.log(`vercel.json rewritten with ${wanted.length} redirects.`);
  } else {
    problems.push('vercel.json redirects are out of sync with src/config/routes.js. Run: SYNC_VERCEL=1 npm run build');
  }
}
for (const r of REDIRECTS) {
  if (!routePaths.has(r.to) && r.to !== '/') problems.push(`redirect ${r.from} points to missing page ${r.to}`);
}

// ---- launch guard
if (ALLOW_INDEXING && SITE_URL === PLACEHOLDER_SITE_URL) problems.push('SITE_LIVE=true but VITE_SITE_URL is still the placeholder.');
warnings.forEach((w) => console.warn('warning (draft page): ' + w));
if (problems.length) {
  console.error('\nPrerender failed:\n - ' + problems.join('\n - '));
  process.exit(1);
}

// ---- route list for the test tools (a file outside dist, so it is never served). It is NOT a sitemap.
fs.mkdirSync(path.join(root, '.cache'), { recursive: true });
fs.writeFileSync(path.join(root, '.cache', 'routes.json'), JSON.stringify(ROUTES.map((r) => ({ path: r.path, kind: r.kind, noindexAlways: Boolean(r.noindexAlways) })), null, 2));

// ---- robots, sitemap and llms.txt. Indexing depends on ONE switch: SITE_LIVE (false unless a person sets it, LAUNCH-CHECKLIST.md).
//   Every build writes sitemap.xml (indexable pages only) and robots.launch.txt (the version to use at launch).
//   false: every page is noindex (see src/lib/seo.js) and robots.txt disallows everything. No llms.txt.
//   true:  noindex is removed from indexable pages, robots.txt is the launch version, and llms.txt is written.
const BOTS = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'];
const lastmod = new Date().toISOString().slice(0, 10);
const indexable = ROUTES.filter((r) => !r.noindexAlways);
const urls = indexable.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n');
write(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
const launchRobots = [
  ...BOTS.map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /api/\n`),
  'User-agent: *\nAllow: /\nDisallow: /api/\n',
  `Sitemap: ${SITE_URL}/sitemap.xml\n`,
].join('\n');
write(path.join(dist, 'robots.launch.txt'), launchRobots);
if (ALLOW_INDEXING) {
  write(path.join(dist, 'robots.txt'), launchRobots);
  const pageList = indexable.map((r) => `- [${r.title.replace(/ \| .*$/, '')}](${SITE_URL}${r.path}): ${r.description}`).join('\n');
  write(path.join(dist, 'llms.txt'), `# Nick Flores, SunnyHill Financial\n\n> Plain-language pages about home loans from Nick Flores, Division Director at SunnyHill Financial (NMLS 422150; company NMLS 1708856). This file is informational. It does not grant or restrict access: robots.txt and the licensing and disclosure pages govern use. Nothing here is an offer, a rate quote or a commitment to lend.\n\n## Key pages\n\n${pageList}\n`);
} else {
  write(path.join(dist, 'robots.txt'), '# DRAFT: this site is not approved for indexing. At launch the build uses robots.launch.txt.\nUser-agent: *\nDisallow: /\n');
}

fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true });
console.log(`Prerendered ${ROUTES.length} pages + 404.html. Indexing: ${ALLOW_INDEXING ? 'ON' : 'OFF (noindex)'}.`);
