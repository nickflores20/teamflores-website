# TODO_FOR_HUMAN.md

This file used to hold a long checklist. It is now split so nothing goes stale:

- **`VERIFY-LIST.md`**: every `[[VERIFY]]` tag on the site, grouped by who must answer (Nick, SunnyHill, compliance, HUD, VA, Nevada Housing Division, CFPB).
- **`COMPLIANCE-REVIEW.md`**: what compliance must decide (reviews, states, photos, sources, disclosures).
- **`AUDIT-REPORT.md`**: the latest audit table.

Still true, and not in those files:

## Services (set in Vercel, never commit)
- `FUB_API_KEY` (and optional `FUB_SYSTEM`, `FUB_SYSTEM_KEY`, `FUB_SOURCE`, `ALLOWED_ORIGIN`) for Follow Up Boss.
- `RESEND_API_KEY`, `LEAD_EMAIL_FROM`, `LEAD_NOTIFY_TO`, optional `LEAD_REPLY_TO` so each lead emails Nick and the lead gets a confirmation.
- `VITE_SITE_URL` (final domain). Until it is set the canonical URLs use `PLACEHOLDER-DOMAIN.example`.

## The Get started flow (/get-started)
It posts to the same `/api/lead` handler as the contact form, so no new service is needed. The handler now accepts a third goal,
"Access my equity" (a one-line change in `api/lead.js`), so **the API must be redeployed** (Vercel does that on your next deploy;
nothing was deployed from here). The state, timing and best time to call are added to the lead's note in Follow Up Boss and in the
email to Nick. The consent wording on that page is tagged for compliance.

## Apply now
The "Apply now" buttons go to SunnyHill's own application page (`secure-clix.com`). That page was flagged for showing rate content.
Compliance must confirm it is approved to link, or give a different page (set `VITE_SONAR_START_APPLICATION_URL`).

## Disable the old Google Apps Script
It is still live, and its URL is in git history. Archive every deployment at script.google.com (Deploy > Manage deployments),
then review or delete the Google Sheet it wrote to.

## Launch (only after compliance approval)
1. Clear every `[[VERIFY]]` tag. The build refuses to go live while any is left.
2. Set `VITE_SITE_URL`, then `VITE_ALLOW_INDEXING=true` and `VITE_DRAFT_BANNER=false`.
3. Submit the sitemap in Search Console.
