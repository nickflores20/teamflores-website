// Stock video pipeline. Usage: node scripts/make-video.mjs [slot]
//
// Originals live in assets/stock-inbox/video/ (not committed). assets/stock-inbox/video/sources.json says what each one is:
//   "<slot>": { "file": "...mp4", "alt": "plain description", "url", "photographer", "site", "license", "date",
//               "start": 3, "length": 9.5, "slow": 1.1, "fade": 1.2, "poster": 2.5 }
//   eq: optional ffmpeg eq filter for a hazy or flat clip (default eq=saturation=0.92).
//   start/length: the window of the original to use, in seconds. slow: slow-motion factor (1.25 = 25 percent slower).
//   fade: seconds of crossfade between the end and the start, so the loop has no visible seam. The loop is (length x slow) minus fade seconds long.
// Output in public/video/: <slot>.mp4 (H.264), <slot>.webm (VP9), <slot>-poster.avif and <slot>-poster.jpg (1280), and -poster-640 / -960 / -1280 versions of both. All 1280 wide, 24 fps, silent, each
// file under 1.5 MB. One light grade, the same for every clip: softer color, hot highlights pulled down, a slight warm shift in the shadows.
// Writes src/content/video.json (what the pages read) and the video table in ASSETS.md.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';

const inbox = 'assets/stock-inbox/video';
const out = 'public/video';
fs.mkdirSync(out, { recursive: true });
const sources = JSON.parse(fs.readFileSync(`${inbox}/sources.json`, 'utf8'));
const only = process.argv[2] && process.argv[2] !== '--posters' ? process.argv[2] : undefined;
const postersOnly = process.argv.includes('--posters'); // keep the encoded videos, redo only the posters and the manifest
const manifestPath = 'src/content/video.json';
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
const LIMIT = 1_500_000;

const run = (args) => {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr);
};

// The shared grade. Highlights are curved down (white tops out near 93 percent), color is a touch softer, shadows go a little warmer.
const GRADE = (eq) => `${eq || 'eq=saturation=0.92'},curves=all='0/0 0.6/0.6 0.8/0.77 1/0.93',colorbalance=rs=0.03:bs=-0.02:rh=-0.03:bh=0.03`;

for (const [slot, src] of Object.entries(sources)) {
  if (src.unused || (only && only !== slot)) continue;
  const input = path.join(inbox, src.file);
  const { start = 0, length = 9, slow = 1, fade = 1.2 } = src;
  const T = length * slow;
  const filter = `[0:v]trim=start=${start}:duration=${length},setpts=(PTS-STARTPTS)*${slow},fps=24,scale=1280:-2,${GRADE(src.eq)},format=yuv420p,split=2[a][b];`
    + `[a]trim=start=${fade},setpts=PTS-STARTPTS[c];[b]trim=end=${fade},setpts=PTS-STARTPTS[d];`
    + `[c][d]xfade=transition=fade:duration=${fade}:offset=${(T - 2 * fade).toFixed(3)}[o]`;
  const mp4 = path.join(out, `${slot}.mp4`);
  const webm = path.join(out, `${slot}.webm`);
  if (!postersOnly) for (let crf = 29; crf <= 40; crf += 2) {
    run(['-i', input, '-filter_complex', filter, '-map', '[o]', '-an', '-c:v', 'libx264', '-profile:v', 'main', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]);
    if (fs.statSync(mp4).size <= LIMIT) break;
  }
  if (!postersOnly) for (let crf = 36; crf <= 50; crf += 3) {
    run(['-i', mp4, '-an', '-c:v', 'libvpx-vp9', '-crf', String(crf), '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', webm]);
    if (fs.statSync(webm).size <= LIMIT) break;
  }
  const png = path.join(out, `${slot}-poster.png`);
  run(['-ss', String(src.poster ?? 2), '-i', mp4, '-frames:v', '1', png]);
  // Posters at 640, 960 and 1280 wide (the page picks the one it needs), so the picture that loads first is as small as it can be.
  for (const w of [640, 960, 1280]) {
    await sharp(png).resize(w).avif({ quality: 50 }).toFile(path.join(out, `${slot}-poster-${w}.avif`));
    await sharp(png).resize(w).jpeg({ quality: 72 }).toFile(path.join(out, `${slot}-poster-${w}.jpg`));
  }
  fs.copyFileSync(path.join(out, `${slot}-poster-1280.avif`), path.join(out, `${slot}-poster.avif`));
  fs.copyFileSync(path.join(out, `${slot}-poster-1280.jpg`), path.join(out, `${slot}-poster.jpg`));
  fs.unlinkSync(png);
  manifest[slot] = {
    alt: src.alt,
    w: 1280,
    h: 720,
    seconds: Number((T - fade).toFixed(1)),
    mp4: fs.statSync(mp4).size,
    webm: fs.statSync(webm).size,
    source: { url: src.url, photographer: src.photographer, site: src.site || 'Pexels', license: src.license, date: src.date, file: src.file },
  };
  console.log(slot, `${manifest[slot].seconds}s`, `mp4 ${(manifest[slot].mp4 / 1024).toFixed(0)} KB`, `webm ${(manifest[slot].webm / 1024).toFixed(0)} KB`);
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

const rows = Object.entries(manifest).map(([slot, m]) => `| public/video/${slot}.mp4, .webm, -poster.avif, -poster.jpg | ${m.alt}. Silent loop, ${m.seconds} s, 1280 wide | ${m.source.url} | ${m.source.photographer} | ${m.source.site} | ${m.source.license} | ${m.source.date} |`);
const section = `<!-- video:start -->\n## Stock video\n\nFree-license aerial clips from Pexels, trimmed, slowed a little, graded together (softer color, highlights pulled down) and looped with a crossfade by \`scripts/make-video.mjs\`. No audio. No readable signs, logos or house numbers. No people close up.\n\n| File | What it shows | Source URL | Photographer | Site | License | Date |\n| --- | --- | --- | --- | --- | --- | --- |\n${rows.length ? rows.join('\n') : '| none yet | | | | | | |'}\n<!-- video:end -->`;
let assets = fs.readFileSync('ASSETS.md', 'utf8');
assets = /<!-- video:start -->[\s\S]*<!-- video:end -->/.test(assets) ? assets.replace(/<!-- video:start -->[\s\S]*<!-- video:end -->/, section) : `${assets.trimEnd()}\n\n${section}\n`;
fs.writeFileSync('ASSETS.md', assets);
