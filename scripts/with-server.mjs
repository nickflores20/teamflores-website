// Runs one command with a gzip static server of dist/ up for its whole life, then stops the server. Nothing is left running.
// Usage: node scripts/with-server.mjs [port=3200] -- <command ...>
import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const split = args.indexOf('--');
const port = split > 0 ? args[0] : '3200';
const cmd = args.slice(split + 1);
const here = path.dirname(fileURLToPath(import.meta.url));
const server = spawn(process.execPath, [path.join(here, 'gzserve.mjs'), path.resolve('dist'), port], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1500));
const r = spawnSync(cmd.join(' '), { shell: true, stdio: 'inherit' });
server.kill();
process.exit(r.status ?? 1);
