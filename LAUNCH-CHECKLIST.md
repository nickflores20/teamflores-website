# Launch checklist

Nothing here is done by the build or by a script. **A person flips `SITE_LIVE`.** It is `false` unless the build environment sets it to `true`.
This site does not promise rankings, traffic or leads, and neither should anything written about it.


## First, before anything else

- [ ] **VERIFY BEFORE LAUNCH: confirm Henderson is a registered SunnyHill branch on NMLS.** The Henderson office is shown on the site and in the LocalBusiness schema from one value, `OFFICE_ADDRESS` in `src/config/office.js` (set it to `null` to remove it everywhere).

## What `SITE_LIVE` does

| | `SITE_LIVE` not set, or `false` (the default) | `SITE_LIVE=true` |
| --- | --- | --- |
| Meta robots | `noindex, nofollow` on every page | `index, follow` on indexable pages. Pages marked `noindexAlways` (drafts, thin state pages) stay noindex |
| `robots.txt` | `User-agent: *` and `Disallow: /` | Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot, Google-Extended, OAI-SearchBot and everyone else allowed, `/api/` blocked, `Sitemap:` line |
| `sitemap.xml` | created, indexable pages only (robots.txt still blocks crawlers, and the domain is the placeholder until `VITE_SITE_URL` is set) | created, indexable pages only |
| `robots.launch.txt` | created: the launch rules, ready to read and compare | created (the same text is used as `robots.txt`) |
| `llms.txt` | not created | created, informational |
| Build guard | none | fails if mock mode is on, if a `[[VERIFY]]` tag remains, or if `VITE_SITE_URL` is still the placeholder |

## Before anyone sets `SITE_LIVE=true`

1. **Compliance has approved** the logo and green palette, the Equal Housing logo placement, the Terms, Accessibility and Disclosures drafts, the privacy
   policy, the consent wording, the selected-reviews label, the review selection rule, and the Zillow reply (`VERIFY-LIST.md`, "Compliance").
2. **Every `[[VERIFY]]` is cleared.** `npm run verify:list` writes `VERIFY-LIST.md`, grouped by who answers each. The build refuses to go live while any is left.
3. **States are verified.** Follow `VERIFY-STATES.md`: read NMLS Consumer Access for NMLS 422150 and 1708856 and set `verified: true` per state. Washington needs Nick's confirmation.
4. **Reviews are re-copied.** `npm run reviews:live` refreshes the Zillow rating and count. Re-copy review text from the live pages (`scripts/build-reviews.mjs`).
5. **Facts are in:** the real office address and hours, a high-resolution headshot, Nick's local notes, the real Calendly link, who contacts a lead and how soon.
6. **Lead intake is live and tested:** set the variables in `LEADS.md` including `LEADS_MODE=live`, send one real test lead, and check the Sheet, Follow Up Boss and both emails.
7. **The Apply page** the site links to has been approved by compliance (it was flagged for showing rates).
8. **Set the build environment** (Vercel, Production): `VITE_MOCK_APPROVED=false`, `VITE_DRAFT_BANNER=false`, `VITE_SITE_URL=<final domain>`, `VITE_LINKEDIN_URL` if there is one, and last of all `SITE_LIVE=true`.

## The build

`npm run build` runs the guard. Read its error if it fails: it lists every remaining tag and the pages they are on. Do not work around it.

## After it is live (a person does these)

- Open `/robots.txt`, `/sitemap.xml` and `/llms.txt` and read them. Check a page's source for `index, follow`.
- Add the site to Google Search Console and Bing Webmaster Tools and submit the sitemap (`SEO-CHECKLIST.md`).
- Check the Henderson Google Business Profile prerequisites (`SEO-CHECKLIST.md`).
- Run Lighthouse on the live home page and one loan page. Keep mobile performance at 75 or more and layout shift at 0.

## Rolling back

Unset `SITE_LIVE` (or set it to `false`) and redeploy. Every page goes back to noindex and `robots.txt` disallows everything. Search engines drop pages on their own schedule, so a rollback is not instant.
