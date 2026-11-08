// Route list for the test tools. prerender.mjs writes .cache/routes.json on every build. This is not a sitemap and is never served.
import fs from 'node:fs';

export function readRoutes() {
  if (!fs.existsSync('.cache/routes.json')) throw new Error('Run npm run build first: .cache/routes.json is missing.');
  return JSON.parse(fs.readFileSync('.cache/routes.json', 'utf8'));
}
// Paths a visitor can reach and that should be audited: every route (drafts included).
export const allPaths = () => readRoutes().map((r) => r.path);
// Paths that are meant to be indexed once the site is live.
export const indexablePaths = () => readRoutes().filter((r) => !r.noindexAlways).map((r) => r.path);
