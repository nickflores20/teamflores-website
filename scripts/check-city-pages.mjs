// City pages, on the prerendered HTML (run after `npm run build`). Usage: node scripts/check-city-pages.mjs [--links]
// 1. No two city pages (Nevada's six and every page in src/content/city-pages.js) share a sentence longer than 12 words. The page's own copy is
//    checked: the hero lead and the article column (the shared step list is left out; the site header, footer, rate quote and contact band
//    sit outside it).
// 2. Each new city page: the H1, county, 2 nearby city pages and the state page, every loan page, both calculators and a Learn article,
//    4 local questions, both NMLS IDs and the state license line, the rate quote and Get started, a title under 60 and a description under
//    155 characters, a canonical, a sitemap entry, BreadcrumbList and areaServed for the city, and no dollar figure, percentage or rate.
// 3. Every internal link on the city pages points to a built page. With --links, every outside link is fetched too.
import fs from 'node:fs';

const routes = JSON.parse(fs.readFileSync('.cache/routes.json', 'utf8'));
const NV = ['henderson', 'las-vegas', 'summerlin', 'north-las-vegas', 'reno', 'boulder-city'].map((s) => `/states/nevada/${s}`);
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
const { CITY_PAGES, cityPath } = await import('../src/content/city-pages.js');
const { NICK_LICENSES } = await import('../src/config/site.js');
const STATE = { AZ: 'Arizona', CA: 'California', FL: 'Florida', NV: 'Nevada', TX: 'Texas' };
const LOANS = ['/fha-loans', '/va-loans', '/conventional-loans', '/jumbo-loans', '/refinance', '/rate-and-term-refinance', '/va-refinance', '/cash-out-refinance'];

let fail = 0;
const ok = (name, cond, extra = '') => { if (!cond) fail++; if (!cond || process.env.VERBOSE) console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${cond || !extra ? '' : ` ${extra}`}`); };
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
const file = (p) => `dist${p === '/' ? '' : p}/index.html`;
const own = (html) => {
  const main = (html.match(/<main[\s\S]*<\/main>/) || [''])[0];
  const article = ((main.match(/<article[^>]*>[\s\S]*?<\/article>/) || [''])[0]).replace(/<ol class="n-steplist[\s\S]*?<\/ol>/g, '').replace(/<span class="n-pending[\s\S]*?<\/span>/g, '')
    // the Texas complaint notice is required wording, the same on every Texas page
    .replace(/<p class="n-txnotice">[\s\S]*?<\/p>/g, '');
  const lead = (main.match(/<p class="n-pagehero__lead">([\s\S]*?)<\/p>/) || ['', ''])[1];
  return text(`${lead} . ${article.replace(/<\/(p|li|dt|dd|h2|h3)>/g, ' . ')}`);
};
const sentences = (t) => t.split(/(?<=[.?!])\s+/).map((s) => s.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim()).filter((s) => s.split(' ').length > 12);

// 1. shared sentences
const pages = [...NV, ...Object.keys(CITY_PAGES).map(cityPath)];
const seen = new Map();
for (const p of pages) {
  const html = fs.readFileSync(file(p), 'utf8');
  for (const s of new Set(sentences(own(html)))) seen.set(s, [...(seen.get(s) || []), p]);
}
const dup = [...seen].filter(([, ps]) => ps.length > 1);
ok(`no sentence over 12 words appears on two city pages (${pages.length} pages)`, dup.length === 0, dup.map(([s, ps]) => `\n   [${ps.join(', ')}] ${s.slice(0, 110)}`).join(''));

// 2. each new page
for (const [key, c] of Object.entries(CITY_PAGES)) {
  const p = cityPath(key);
  const html = fs.readFileSync(file(p), 'utf8');
  const main = (html.match(/<main[\s\S]*<\/main>/) || [''])[0];
  const t = text(main);
  const route = routes.find ? routes.find((r) => r.path === p) : null;
  const title = (html.match(/<title>([^<]*)<\/title>/) || ['', ''])[1].replace(/&amp;/g, '&');
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || ['', ''])[1].replace(/&amp;/g, '&');
  const lic = NICK_LICENSES.find((l) => l.code === c.code);
  ok(`${p}: H1`, new RegExp(`<h1[^>]*>Home loans in ${c.name}, ${STATE[c.code]}</h1>`).test(html));
  ok(`${p}: title under 60 (${title.length})`, title.length > 0 && title.length < 60, title);
  ok(`${p}: description under 155 (${desc.length})`, desc.length > 0 && desc.length < 155);
  ok(`${p}: canonical`, html.includes(`<link rel="canonical" href="https://www.teamfloreslending.com${p}"`));
  ok(`${p}: in the sitemap`, sitemap.includes(`${p}</loc>`));
  ok(`${p}: BreadcrumbList`, /"@type":"BreadcrumbList"/.test(html) && html.includes(`"name":"${c.name}"`));
  ok(`${p}: areaServed names ${c.name}, ${c.code}`, html.includes(`"@type":"City","name":"${c.name}, ${c.code}"`));
  ok(`${p}: names ${c.county}`, t.includes(c.county));
  ok(`${p}: links 2 nearby city pages and the state page`, c.near.every((k) => main.includes(`href="${cityPath(k)}"`)) && main.includes(`href="/states/${STATE[c.code].toLowerCase()}"`));
  ok(`${p}: links every loan page`, LOANS.every((l) => main.includes(`href="${l}"`)));
  ok(`${p}: both calculators and a Learn article`, main.includes('href="/calculators/mortgage-payment"') && main.includes('href="/calculators/home-affordability"') && /href="\/learn\/[a-z-]+"/.test(main));
  ok(`${p}: 4 local questions`, (main.match(/<div class="n-qa__item">/g) || []).length === 4);
  ok(`${p}: NMLS 422150, 1708856 and the ${c.code} license line`, /422150/.test(t) && /1708856/.test(t) && t.includes(lic.label));
  ok(`${p}: Get a rate quote and Get started`, t.includes('Get a rate quote') && main.includes('href="/get-started'));
  const article = (main.match(/<article[^>]*>[\s\S]*?<\/article>/) || [''])[0];
  ok(`${p}: says Serving ${c.name}, no street address in the page copy`, t.includes(`Serving ${c.name}`) && !/Coronado Center/.test(article) && !/class="n-office"/.test(main));
  ok(`${p}: hero photo`, html.includes(`/stock/${c.photo}-bg-`) && html.includes(`<link rel="preload" as="image" type="image/avif"`));
  ok(`${p}: no dollar figure, percentage or rate`, !/\$\s?\d|\d\s?%|\bpercent\b|\bAPR\b|interest rate of/i.test(own(html)));
  ok(`${p}: noindex while mock mode is on`, /<meta name="robots" content="noindex/.test(html));
}

// 3. links
const ext = new Map();
let internal = 0;
for (const p of pages) {
  const main = (fs.readFileSync(file(p), 'utf8').match(/<main[\s\S]*<\/main>/) || [''])[0];
  for (const m of main.matchAll(/href="([^"#]+)/g)) {
    const u = m[1].replace(/&amp;/g, '&');
    if (u.startsWith('/')) {
      internal++;
      const clean = u.split('?')[0].replace(/\/$/, '') || '/';
      ok(`${p}: link ${u} is a built page`, fs.existsSync(file(clean)));
    } else if (/^https?:/.test(u)) ext.set(u, p);
  }
}
console.log(`${internal} internal links checked on ${pages.length} city pages`);
if (process.argv.includes('--links')) {
  const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36';
  for (const [u, from] of ext) {
    let status = 0;
    try { status = (await fetch(u, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(25000) })).status; } catch { status = 0; }
    const blocked = status === 403 || status === 429;
    ok(`outside link ${u} (${status}${blocked ? ', blocks robots' : ''}, from ${from})`, (status > 0 && status < 400) || blocked);
    console.log(`${status} ${u}`);
  }
}
console.log(fail ? `\n${fail} check(s) failed.` : '\nAll city page checks passed.');
process.exit(fail ? 1 : 0);
