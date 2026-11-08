# Lead intake

Two forms feed one handler: the **Get started** flow (`/get-started`) and the **contact form** (contact page and the dark band on inner pages).
Both post to `/api/lead` (`api/lead.js`, a Vercel serverless function; the Vite dev server runs the same file).

## Modes (`LEADS_MODE`)

- `mock` (the default, also when the variable is missing): the lead is validated and the record is built, but **nothing is sent**.
  The record comes back to the browser so a tester can see exactly what would be sent. The done screen says "Mockup mode: nothing was sent."
- `live`: the record goes to every output below that is configured. At least one must be configured or the endpoint answers 503, so a lead is never silently dropped.

## The record (one per lead)

`name, phone, email, goal, state, timeline, preferredContactTime, note, source ("Website Sunnyhill"), page, pageUrl,
utm_source, utm_medium, utm_campaign, utm_term, utm_content, timestamp (ISO), consent (true), consentVersion, consentText`.
Consent is a checkbox that starts unchecked. The choice, the exact wording and its version (`CONSENT_VERSION` in `src/config/site.js`) are stored with the lead.

## Outputs and the environment variables each needs

Set these in Vercel (Project, Settings, Environment Variables). Nothing is hardcoded and nothing is committed.

| Output | Variables |
| --- | --- |
| Mode | `LEADS_MODE=live` (omit or `mock` to keep it mock) |
| Google Sheet (Apps Script) | `LEADS_SHEET_WEBHOOK_URL` = the web app `/exec` URL from `apps-script/Code.gs` |
| Follow Up Boss event | `FUB_API_KEY`; optional `FUB_SYSTEM`, `FUB_SYSTEM_KEY`; `FUB_SOURCE` (default `Website`) |
| Notification to Nick | `RESEND_API_KEY`, `LEAD_EMAIL_FROM` (a verified sender), `LEAD_NOTIFY_TO` = `Nick@sunnyhillfinancial.com` |
| Confirmation to the lead | the same three, plus optional `LEAD_REPLY_TO` |
| Optional | `ALLOWED_ORIGIN` (reject other origins) |
| Site setting (build time) | `VITE_CALENDLY_URL` = Nick's booking link (tagged [[VERIFY]] until set) |

No texts are sent. No personal email address is on the site or in the code.

## The sheet

Create a Google Sheet, open Extensions, Apps Script, paste `apps-script/Code.gs`, deploy as a Web App (Execute as me, Anyone can access), and put the
`/exec` URL in `LEADS_SHEET_WEBHOOK_URL`. The script writes a header row the first time. The old script URL in git history belonged to the old site:
archive that deployment (see `TODO_FOR_HUMAN.md`).

## What the forms never do

- Ask for a Social Security number, date of birth, income, credit or account numbers. The handler also rejects text that looks like one.
- Say the visitor is approved or qualified.
- Promise a response time. The done screen and the contact page say what happens next and who will contact the visitor. Nick fills in a real time (a [[VERIFY]] is there for it).
- Block a visitor whose state is not Nick's. They see "Nick is not licensed in that state. Call us and we will point you to the right person." and can still send.

## Test it

`node scripts/check-lead.mjs` runs the handler in mock mode and checks the record, consent, and the rejection of sensitive text. It sends nothing.
