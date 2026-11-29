# Residential lead intake (/get-started)

## Where the questions come from

The live site before the restructure (branch `main` at commit `e694de7`, file `src/components/LeadForm.jsx`, "Get Your Free Mortgage
Quote") had a step-by-step quote form. The intake keeps its questions, answer options and order:

| Old step | Question | Kept |
|---|---|---|
| 1 | What is your zip code? | Yes (step 1) |
| 2 | What type of loan do you need? (8 options) | Yes (step 2) |
| 3 | Are you looking for a VA loan? (shown only for VA) | Folded into step 2: "VA loan" is already the answer |
| 4 | What type of property? (6 options) | Yes |
| 5 | Estimate your credit score (5 ranges) | Yes |
| 6 | Is this your first property purchase? | Yes |
| 7 | Current purchase situation (4 options) | Yes |
| 8 | How will this property be used? (3 options) | Yes |
| 9 | Purchase price (14 ranges) | Yes |
| 10 | Estimated down payment (8 options) | Yes |
| 11 | Rate type: fixed, adjustable, not sure | Yes |
| 12 | Gross annual household income (8 ranges) | Yes |
| 13 | Employment status (5 options) | Yes |
| 14 | Bankruptcy, short sale or foreclosure in the last 3 years | Yes |
| 15 | Can you show proof of income? | Yes |
| 16 | Working with a real estate agent? | Yes |
| 17 | How did you hear about us? (8 options) | Yes |
| 18 | Contact: first name, last name, email, phone, one at a time | Yes (step 17) |

## What was not reused

- The old styling (navy, gold, particles, slide animations).
- The HELOC pop-up, which compared payments ("$33,000 at $260/month", "6x more equity"). Replaced by a neutral note.
- The low-credit pop-up, which said Nick "has helped many clients in your situation get approved". Replaced by a neutral note.
- The old submit, which posted straight from the browser to a Google Apps Script URL and showed "thank you" even if it failed.
  The intake posts to `/api/lead` (lead_type `residential`, every answer as its own field) and shows the call-or-email fallback when
  the lead is not delivered.
- localStorage. Progress is kept in sessionStorage (cleared when the tab closes, and after a successful submit).

## Branches

- **Purchase, new build, conventional hybrid, not sure, VA:** all 17 steps. VA shows the old "Thank you for your service" note.
- **Refinance, HELOC / equity, reverse mortgage:** the purchase-only steps (first purchase, purchase stage, down payment, real estate
  agent) are skipped, and the price question asks for the home's estimated value with the same 14 ranges. The step count shows the
  steps on that path.
- **A zip code outside Nick's licensed states** (from `src/content/states.js` and `NICK_LICENSES`, Utah under Temporary Authority): a
  polite message and a link to SunnyHill's main site. No contact details are asked for.

## Open items for compliance

- The old answer options include credit score ranges (for example "Excellent 740+") and down payment shares (for example "3.5% down").
  They are the visitor's own self-assessment, not stated requirements, but the site's content rules avoid credit cutoffs and
  percentages on residential pages. [Listed in VERIFY-LIST.md.]
