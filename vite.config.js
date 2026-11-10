import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Serves /api/lead from api/lead.js during `vite` and `vite preview` so the form
// can be tested locally. On Vercel, the file runs as a serverless function.
function leadApi(env) {
  const attach = (server) => {
    // Prerendered pages live at <route>/index.html. Without this, `vite preview` serves the home HTML for /about.
    // Also mirrors Vercel: 301s from vercel.json, and the real 404 page for unknown URLs. Preview only.
    server.middlewares.use((req, res, next) => {
      const [pathname, query = ''] = (req.url || '').split('?');
      if (pathname.startsWith('/api/') || pathname.startsWith('/@') || pathname.startsWith('/src/')) return next();
      const dist = path.resolve('dist');
      if (!fs.existsSync(dist)) return next();
      let redirects = [];
      try { redirects = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8')).redirects || []; } catch { /* none */ }
      const hit = redirects.find((r) => r.source === pathname.replace(/\/$/, ''));
      if (hit) { res.statusCode = 301; res.setHeader('Location', hit.destination); return res.end(); }
      const clean = pathname.replace(/\/$/, '');
      if (pathname !== '/' && !/\.\w+$/.test(pathname)) {
        if (fs.existsSync(path.join(dist, clean.slice(1), 'index.html'))) {
          if (!pathname.endsWith('/')) req.url = `${pathname}/${query ? `?${query}` : ''}`;
        } else if (fs.existsSync(path.join(dist, '404.html'))) {
          res.statusCode = 404; res.setHeader('Content-Type', 'text/html');
          return res.end(fs.readFileSync(path.join(dist, '404.html')));
        }
      }
      next();
    });
    server.middlewares.use('/api/lead', async (req, res) => {
      // Make .env values visible to the handler locally (never printed).
      for (const k of ['FUB_API_KEY', 'FUB_SYSTEM', 'FUB_SYSTEM_KEY', 'FUB_SOURCE', 'ALLOWED_ORIGIN', 'DEMO_MODE', 'LEADS_MODE', 'LEADS_SHEET_WEBHOOK_URL', 'RESEND_API_KEY', 'LEAD_NOTIFY_TO', 'LEAD_EMAIL_FROM', 'LEAD_REPLY_TO']) {
        if (env[k] && !process.env[k]) process.env[k] = env[k];
      }
      const { default: handler } = await import(/* @vite-ignore */ `${pathToFileURL(path.resolve('api/lead.js')).href}?t=${Date.now()}`);
      await handler(req, res);
    });
  };
  return {
    name: 'lead-api',
    configureServer: attach,
    configurePreviewServer: attach,
  };
}

// Production client build only: internal [[VERIFY]] notes never reach the browser. <Pending>...</Pending> loses its text (the component renders
// nothing in production) and inline [[VERIFY ...]] markers are cut out of content strings. The SSR build keeps them, so the prerender script can
// collect them for VERIFY-LIST.md and the launch guard, and then strips them from the HTML it writes (scripts/prerender.mjs).
function stripMarkers() {
  return {
    name: 'strip-verify-markers',
    apply: 'build',
    enforce: 'pre',
    transform(code, id) {
      if (!/[\\/]src[\\/].*\.(jsx?|tsx?)$/.test(id)) return null;
      const out = code
        .replace(/<Pending(\s[^>]*)?>[\s\S]*?<\/Pending>/g, (m, a) => `<Pending${a || ''} />`)
        // A marker becomes a private-use character that rich() (Noir.jsx) splits on and drops. The text on each side then stays a separate
        // text node, exactly as in the server render (where the note was a <span>, and the prerender leaves an empty comment in its place).
        .replace(/\[\[VERIFY[^\]]*\]\]/g, '\\uE000');
      return out === code ? null : { code: out, map: null };
    },
  };
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    // Expose SITE_LIVE (no VITE_ prefix) to the code, next to the VITE_ variables.
    envPrefix: ['VITE_', 'SITE_LIVE'],
    plugins: [...(isSsrBuild ? [] : [stripMarkers()]), react(), leadApi(env)],
    // No comments of any kind (legal comments included) in the shipped JS and CSS.
    esbuild: { legalComments: 'none' },
    // Do not watch big folders that are not source (screenshots, build output, skills, the old prototype). Keeps the dev server light.
    server: { port: 3000, open: false, watch: { ignored: ['**/node_modules/**', '**/.git/**', '**/screenshots/**', '**/temporary screenshots/**', '**/dist/**', '**/dist-server/**', '**/.claude/**', '**/.agents/**', '**/warm-noir/**', '**/assets/ai-inbox/**'] } },
    preview: { port: 3000 },
    build: {
      outDir: 'dist',
      chunkSizeWarningLimit: 600,
      rollupOptions: isSsrBuild
        ? {}
        : {
            output: {
              manualChunks: {
                vendor: ['react', 'react-dom', 'react-router-dom'],
              },
            },
          },
    },
    ssr: { noExternal: [] },
  };
});
