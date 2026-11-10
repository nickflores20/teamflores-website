# Mockup mode

The site is a **mockup of how it will look once everything is approved.** Mock mode is on by default (everywhere, including
local dev and preview builds). It changes only what the visitor sees. Nothing is approved by being shown.

## What mock mode does

- The banner reads "Draft mockup, not approved."
- The SunnyHill logo and green palette show with no "pending approval" notes.
- Every `[[VERIFY ...]]` note lives in `src/` only. **No build ships them**: the client build cuts them out of the JavaScript, the prerender
  lists them (`.cache/verify-tags.json`, then `npm run verify:list` writes `VERIFY-LIST.md`) and strips them from the HTML, and
  `scripts/check-dist.mjs` fails the build if `[[`, `VERIFY`, `TODO`, `waiting on` or `DESIGN.md` reaches `dist`. To see them on the pages,
  run the dev server and add `?showTags=1` to any address (`?showTags=0` hides them again). That works in dev only.
- States the owner confirmed (Nick: 10, SunnyHill: 26, in `src/content/states.js`) are lit on the map. Their license numbers are
  not shown, and each is still a `[[VERIFY]]`. In a real launch only `verified: true` rows are lit.
- Terms of use, Accessibility and Disclosures and licenses carry plain draft text. In the source each is marked
  "Draft pending compliance review". The page itself does not say so.

## What mock mode never does

- It never lets search engines in. `SITE_LIVE` is a separate switch and is false by default: every page is `noindex` and
  `robots.txt` disallows everything.
- It never publishes: nothing here deploys the site.

## The launch guard

`npm run build` fails when:

1. `SITE_LIVE=true` and `VITE_MOCK_APPROVED` is on (it is on unless set to `false`), or
2. `SITE_LIVE=true` and any `[[VERIFY]]` tag remains. The error lists each distinct tag and the pages it is on.

Try it: `SITE_LIVE=true VITE_SITE_URL=https://example.com npm run build`.

## How to turn mock mode off

1. Set `VITE_MOCK_APPROVED=false` in the build environment (Vercel project settings, or `.env`).
2. Rebuild. The banner reads "DRAFT, pending company compliance approval",
   and only states with `verified: true` are lit.
3. Clear the notes one by one: `npm run verify:list` writes `VERIFY-LIST.md`, grouped by who answers each.
4. When none are left (and compliance has approved the logo, palette, drafts and the review label), follow `LAUNCH-CHECKLIST.md`.
   That is the only time `SITE_LIVE=true` is set, and it is set by a person.
