// Lighthouse mobile, median of N runs, against a gzip static server of dist/ that this script starts and stops itself.
// Usage: node scripts/lh-median.mjs <gzserve.mjs path> [path=/] [runs=6] [port=3200]
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [serve, route = '/', runsArg = '6', port = '3200'] = process.argv.slice(2);
const runs = Number(runsArg);
const dist = path.resolve('dist');
const chrome = process.env.CHROME_PATH || 'C:/Users/Kalianny Flores/.cache/puppeteer/chrome/win64-146.0.7680.76/chrome-win64/chrome.exe';
const server = spawn(process.execPath, [serve, dist, port], { stdio: 'ignore' });
const stop = () => { try { server.kill(); } catch { /* already gone */ } };
process.on('exit', stop);
await new Promise((r) => setTimeout(r, 2000));

const out = [];
for (let i = 0; i < runs; i += 1) {
  const f = path.join(os.tmpdir(), `lh-${Date.now()}-${i}.json`);
  const cmd = `npx --yes lighthouse "http://localhost:${port}${route}" --quiet --chrome-flags="--headless=new --no-sandbox" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path="${f}"`;
  const r = spawnSync(cmd, { shell: true, env: { ...process.env, CHROME_PATH: chrome }, encoding: 'utf8' });
  if (!fs.existsSync(f)) { console.log('run', i + 1, 'failed', (r.stderr || '').slice(0, 200)); continue; }
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const a = j.audits;
  out.push({ perf: Math.round(j.categories.performance.score * 100), a11y: Math.round(j.categories.accessibility.score * 100), bp: Math.round(j.categories['best-practices'].score * 100), seo: Math.round(j.categories.seo.score * 100), lcp: a['largest-contentful-paint'].numericValue, cls: a['cumulative-layout-shift'].numericValue, tbt: a['total-blocking-time'].numericValue, fcp: a['first-contentful-paint'].numericValue, el: a['largest-contentful-paint-element']?.details?.items?.[0]?.items?.[0]?.node?.snippet || '' });
  fs.unlinkSync(f);
}
stop();
const med = (k) => { const v = out.map((x) => x[k]).sort((p, q) => p - q); return v.length ? v[Math.floor(v.length / 2)] : null; };
console.log(route, 'runs', out.length, 'perf each', out.map((x) => x.perf).join(','));
console.log('median perf', med('perf'), 'a11y', med('a11y'), 'bp', med('bp'), 'seo', med('seo'), '| LCP', (med('lcp') / 1000).toFixed(2), 's  FCP', (med('fcp') / 1000).toFixed(2), 's  TBT', Math.round(med('tbt')), 'ms  CLS', med('cls').toFixed(3));
console.log('LCP element:', (out[0]?.el || '').slice(0, 140));
