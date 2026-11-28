# Lead setup in Vercel

For the owner. Set these in **Vercel → the project → Settings → Environment Variables**, for the **Production** environment (add them to
Preview too if you want to test there), then **redeploy**. Type the values only in Vercel: never in chat, never in a file in this repo.

Both forms (the home loan form and the LeyLine commercial form) post to `/api/lead`. Until `LEADS_MODE` is `live`, the endpoint sends nothing
and the visitor sees "Mockup mode. Nothing was sent."

## Required: email every lead to Nick

| Name | Value | Where you get it |
| --- | --- | --- |
| `LEADS_MODE` | `live` | Type it. Anything else (or no value) is mock mode. |
| `RESEND_API_KEY` | Your Resend API key (starts with `re_`) | resend.com → sign in → **API Keys** → Create API key (permission: Sending access). Copy it straight into Vercel. |
| `LEAD_EMAIL_FROM` | A sender on your own domain, for example `Team Flores Website <leads@teamfloreslending.com>` | First add and verify `teamfloreslending.com` in Resend → **Domains**. Resend shows DNS records (SPF, DKIM); add them where the domain's DNS is managed (Vercel → Domains, or your registrar). The address must be on that verified domain. |
| `LEAD_NOTIFY_TO` | `Nick@sunnyhillfinancial.com` | Type it. Several addresses can be separated by commas. |

With these four set, every lead (residential and commercial) sends one notification email to Nick. A commercial lead has the subject
"New commercial inquiry" and a "Lead type: commercial" line, and the visitor gets a short confirmation email.

## Recommended

| Name | Value | Where you get it |
| --- | --- | --- |
| `LEAD_REPLY_TO` | `Nick@sunnyhillfinancial.com` | Type it. When a visitor replies to their confirmation email, the reply goes to Nick. |
| `ALLOWED_ORIGIN` | `https://www.teamfloreslending.com` | Type it exactly (www, no trailing slash). The endpoint then rejects posts from other websites. |
| `LEADS_SHEET_WEBHOOK_URL` | The Apps Script web app URL (ends in `/exec`) | The Google Sheet → **Extensions → Apps Script** → paste `apps-script/Code.gs` → **Deploy → New deployment → Web app** (Execute as: Me; Who has access: Anyone) → copy the URL. Each lead becomes a row. Add a "Lead type" column at the end of the sheet if you want that field shown (the script writes the existing columns only). |

## Leave these alone

| Name | Why |
| --- | --- |
| `DEMO_MODE` | Must be unset. `1` forces mock mode even when `LEADS_MODE` is `live`. |
| `FUB_API_KEY`, `FUB_SYSTEM`, `FUB_SYSTEM_KEY`, `FUB_SOURCE` | Follow Up Boss. The CRM work is on hold; leave them unset. |
| `VITE_SITE_LIVE` | Never set it until SunnyHill approves. It turns indexing on, and the build refuses while mock mode or `[[VERIFY]]` tags remain. |
| `VITE_SITE_URL` | Not needed: the site already uses `https://www.teamfloreslending.com`. |

## Check it works

After the redeploy, send one test from each form with your own email. Nick should get two notification emails (one says "New commercial
inquiry"), and you should get two confirmation emails. If the endpoint answers 503, `LEADS_MODE` is `live` but no output is set up.
