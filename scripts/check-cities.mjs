// Nevada city pages, on the prerendered HTML: no paragraph of page copy appears on two city pages, each page names its county, links the
// Nevada page and two other city pages, links every loan page, has 4 local questions, carries both NMLS IDs, says "Serving <City>" when it is
// not Henderson or Las Vegas (and then shows no street address in the page body), has areaServed for its city, and shows no dollar figure,
// percentage or rate. Shared site parts (the header, footer, the step list, the reviews band and the contact band) are left out of the copy check.
// Usage (after `npm run build`): node scripts/check-cities.mjs
import fs from 'node:fs';

const CITIES = [
  ['henderson', 'Henderson', 'Clark County', true],
  ['las-vegas', 'Las Vegas', 'Clark County', true],
  ['summerlin', 'Summerlin', 'Clark County', false],
  ['north-las-vegas', 'North Las Vegas', 'Clark County', false],
  ['reno', 'Reno', 'Washoe County', false],
  ['boulder-city', 'Boulder City', 'Clark County', false],
];
const LOANS = ['/fha-loans', '/va-loans', '/conventional-loans', '/jumbo-loans', '/refinance', '/rate-and-term-refinance', '/va-refinance', '/cash-out-refinance'];
let fail = 0;
const ok = (name, cond, extra = '') => { if (!cond) fail++; console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${cond || !extra ? '' : ` ${extra}`}`); };
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();

const seen = new Map();
for (const [slug, name, county, office] of CITIES) {
  const html = fs.readFileSync(`dist/states/nevada/${slug}/index.html`, 'utf8');
  const main = (html.match(/<main[\s\S]*<\/main>/) || [''])[0];
  // the page's own copy: the article column, without the shared step list
  const article = ((main.match(/<article>[\s\S]*?<\/article>/) || [''])[0]).replace(/<ol class="n-steplist[\s\S]*?<\/ol>/g, '');
  const lead = text((main.match(/<p class="n-pagehero__lead">([\s\S]*?)<\/p>/) || ['', ''])[1]);
  const paras = [lead, ...[...article.matchAll(/<(p|dd)[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => text(m[2]))].filter((t) => t.length > 50 && !/^Written by Nick Flores/.test(t));
  for (const p of paras) seen.set(p, [...(seen.get(p) || []), slug]);
  const t = text(main);
  ok(`${slug}: names ${county}`, t.includes(county));
  ok(`${slug}: links the Nevada page and two other city pages`, main.includes('href="/states/nevada"') && CITIES.filter(([s]) => s !== slug && main.includes(`href="/states/nevada/${s}"`)).length >= 2);
  ok(`${slug}: links every loan page`, LOANS.every((l) => main.includes(`href="${l}"`)), LOANS.filter((l) => !main.includes(`href="${l}"`)).join(','));
  ok(`${slug}: 4 local questions`, (main.match(/<div class="n-qa__item">/g) || []).length === 4);
  ok(`${slug}: NMLS 422150 and 1708856`, /422150/.test(t) && /1708856/.test(t));
  if (!office) {
    ok(`${slug}: says Serving ${name}`, t.includes(`Serving ${name}`));
    ok(`${slug}: no street address in the page body`, !/Coronado Center/.test(article) && !/class="n-office"/.test(main));
  }
  ok(`${slug}: areaServed names ${name}`, html.includes(`"@type":"City","name":"${name}, NV"`));
  ok(`${slug}: no dollar figure, percentage or rate`, !/\$\s?\d|\d\s?%|\bpercent\b|\bAPR\b|interest rate of/i.test(text(article) + lead));
}
const dup = [...seen].filter(([, s]) => new Set(s).size > 1);
ok('no paragraph appears on two city pages', dup.length === 0, dup.map(([p, s]) => `\n   [${[...new Set(s)].join(', ')}] ${p.slice(0, 90)}`).join(''));
console.log(fail ? `\n${fail} check(s) failed.` : '\nAll city page checks passed.');
process.exit(fail ? 1 : 0);
