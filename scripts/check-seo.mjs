// SEO checks on the prerendered pages (run after `npm run build`):
//   titles under 60 characters and unique; one H1; indexable loan, state and city pages have at least 300 words in <main>;
//   loan, state and city pages have 4 to 6 "Common questions", the FAQPage schema holds exactly those, and nothing in it is a note;
//   BreadcrumbList on every inner page; LocalBusiness at the Henderson office with SunnyHill Financial as parent; no review or rating schema.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const routes = JSON.parse(fs.readFileSync(path.resolve('.cache', 'routes.json'), 'utf8'));
const MIN_WORDS = 300;
const FAQ_PAGES = /^\/(fha-loans|va-loans|conventional-loans|jumbo-loans|refinance|rate-and-term-refinance|va-refinance|cash-out-refinance|first-time-buyer|down-payment-help|buy-a-home|states\/[a-z-]+|states\/nevada\/(henderson|las-vegas|summerlin|north-las-vegas|reno|boulder-city|fha-loans|va-loans|down-payment-help))$/;
let fail = 0;
const ok = (name, cond, extra = '') => { if (!cond) fail++; console.log(`${cond ? 'PASS' : 'FAIL'} ${name}${cond || !extra ? '' : ` ${extra}`}`); };
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();

const titles = new Map();
const words = [];
for (const r of routes) {
  const file = path.join(dist, r.path === '/' ? 'index.html' : `${r.path.slice(1)}/index.html`);
  if (!fs.existsSync(file)) { ok(`${r.path}: prerendered`, false); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const title = ((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '').replace(/&amp;/g, '&');
  ok(`${r.path}: title under 60 (${title.length})`, title.length < 60, title);
  titles.set(title, [...(titles.get(title) || []), r.path]);
  ok(`${r.path}: one H1`, (html.match(/<h1[\s>]/g) || []).length === 1);
  // No text cut off at an abbreviation ("backed by the U."): the meta description, and every card line, excerpt and lead on the page.
  const desc = ((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  const CUT = /\b(U|U\.S|Dept|Inc|Jr|Sr|St|Mr|Mrs|Ms|Dr|No|vs|etc|Co|Corp|Ltd|approx)\.$/;
  const pieces = [desc, ...[...html.matchAll(/<(?:span|p)[^>]*class="(?:r-loan__line|r-acard__line|n-pagehero__lead|r-path__line|c-sub|k-big__l)[^"]*"[^>]*>([^<]*)</g)].map((m) => m[1]),
    ...[...html.matchAll(/<a[^>]*class="r-loan"[^>]*>[\s\S]*?<span>([^<]*)<\/span>/g)].map((m) => m[1])].map((t) => t.trim()).filter(Boolean);
  const cut = pieces.filter((t) => CUT.test(t));
  ok(`${r.path}: no description, card line or excerpt cut off at an abbreviation`, cut.length === 0, cut.join(' | '));
  const main = (html.match(/<main[\s\S]*<\/main>/) || [''])[0];
  const n = text(main).split(' ').filter((w) => /[a-z]/i.test(w)).length;
  words.push([r.path, n, r.noindexAlways]);
  // The word rule is for the content pages (loan, state and city). Tools, contact and legal pages are judged by their job, not their length.
  if (!r.noindexAlways && FAQ_PAGES.test(r.path)) ok(`${r.path}: indexable page has ${n} words (at least ${MIN_WORDS})`, n >= MIN_WORDS);
  const ld = JSON.parse((html.match(/<script type="application\/ld\+json" id="ld-json">([\s\S]*?)<\/script>/) || [])[1] || '{"@graph":[]}');
  const graph = ld['@graph'] || [];
  const types = graph.map((g) => g['@type']);
  if (r.path !== '/') ok(`${r.path}: BreadcrumbList`, types.includes('BreadcrumbList'));
  ok(`${r.path}: Person schema`, types.includes('Person'));
  const s = JSON.stringify(ld);
  ok(`${r.path}: LocalBusiness at the Henderson office with SunnyHill as parent, Person (Division Director), no review or rating`, !/AggregateRating|"Review"/.test(s) && /"LocalBusiness"/.test(s) && /"jobTitle":"Division Director"/.test(s) && /"addressLocality":"Henderson"/.test(s) && /"parentOrganization":\{[^}]*"name":"SunnyHill Financial, Inc."/.test(s));
  const faqNode = graph.find((g) => g['@type'] === 'FAQPage');
  // $250M (LeyLine's institutional starting point) is commercial-only, and wherever it appears the disclaimer sentence appears too.
  if (r.path !== '/commercial-financing') ok(`${r.path}: no $250M on a non-commercial page`, !/\$250M/.test(text(main)));
  else ok(`${r.path}: $250M carries the full disclaimer`, /\$250M/.test(text(main)) && text(main).includes('All financing is subject to project-specific review, capital partner requirements, underwriting, and availability.'));
  const shown = (main.match(/<div class="n-qa__item">/g) || []).length;
  if (FAQ_PAGES.test(r.path)) {
    ok(`${r.path}: 4 to 6 common questions shown (${shown})`, shown >= 4 && shown <= 6);
    ok(`${r.path}: FAQPage matches what is shown`, faqNode && faqNode.mainEntity.length === shown
      && faqNode.mainEntity.every((q) => text(main).includes(q.name.replace(/'/g, '').slice(0, 20)) || main.includes(q.name.slice(0, 20))));
    ok(`${r.path}: FAQ schema has no notes or numbers banned by the rules`, faqNode && !/VERIFY|\[\[|%|percent|APR/i.test(JSON.stringify(faqNode)));
  } else {
    ok(`${r.path}: no FAQPage without visible questions`, !faqNode || shown > 0);
  }
}
for (const [t, ps] of titles) ok(`title "${t}" is unique`, ps.length === 1, ps.join(', '));
console.log('\nWords in <main> (indexable pages first):');
words.sort((a, b) => Number(a[2]) - Number(b[2]) || a[1] - b[1]).forEach(([p, n, no]) => console.log(`  ${String(n).padStart(5)}  ${no ? 'noindex ' : 'index   '} ${p}`));
console.log(fail ? `\n${fail} check(s) failed.` : '\nAll SEO checks passed.');
process.exit(fail ? 1 : 0);
