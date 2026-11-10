// Fails the build if anything internal reached dist: [[VERIFY]] markers, the words VERIFY, TODO or "waiting on", or a pointer to DESIGN.md.
// Text files are checked for "[[" too. In JavaScript, "[[" is also how nested arrays start, so there it fails only on the marker form ("[[" then a capitalized word: "[[VERIFY:", "[[NOTE ").
import fs from 'node:fs';
import path from 'node:path';

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const TEXT = /\.(html|css|xml|txt|json|webmanifest|svg)$/;
const RULES = [['[[', /\[\[/], ['VERIFY', /VERIFY/], ['DESIGN.md', /DESIGN\.md/], ['TODO', /TODO/], ['waiting on', /waiting on/i]];
const JS_RULES = [['[[ + marker word', /\[\[[A-Z]{3,}[: \]]/], ['VERIFY', /VERIFY/], ['DESIGN.md', /DESIGN\.md/], ['TODO', /TODO/], ['waiting on', /waiting on/i]];
const found = [];
for (const f of walk('dist')) {
  const isJs = /\.m?js$/.test(f);
  if (!isJs && !TEXT.test(f)) continue;
  const s = fs.readFileSync(f, 'utf8');
  for (const [name, rx] of isJs ? JS_RULES : RULES) {
    const m = s.match(rx);
    if (m) found.push(`${path.relative('dist', f)}: "${name}" near "${s.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' ')}"`);
  }
}
if (found.length) {
  console.error(`dist check failed: internal text reached the build (${found.length}):\n - ${found.slice(0, 40).join('\n - ')}`);
  process.exit(1);
}
console.log('dist check: no internal markers, notes or comments.');
