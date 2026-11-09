import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const root = path.resolve(process.argv[2] || 'dist');
const port = Number(process.argv[3] || 3200);
const types = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.xml': 'application/xml', '.txt': 'text/plain' };

http.createServer((q, r) => {
  const p = decodeURIComponent(q.url.split('?')[0]);
  // On the real host /api/geo answers with the visitor's region; here there is no region header, so it answers with an empty object like the function does.
  if (p === '/api/geo') { r.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); return r.end('{}'); }
  let f = path.join(root, p);
  if (!f.startsWith(root)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  let status = 200;
  if (!fs.existsSync(f)) { f = path.join(root, '404.html'); status = 404; }
  const ext = path.extname(f);
  const buf = fs.readFileSync(f);
  const h = { 'content-type': types[ext] || 'application/octet-stream', 'cache-control': 'public,max-age=31536000' };
  if (['.html', '.js', '.css', '.svg', '.xml'].includes(ext) && /gzip/.test(q.headers['accept-encoding'] || '')) {
    h['content-encoding'] = 'gzip';
    r.writeHead(status, h);
    return r.end(zlib.gzipSync(buf));
  }
  r.writeHead(status, h);
  return r.end(buf);
}).listen(port);
