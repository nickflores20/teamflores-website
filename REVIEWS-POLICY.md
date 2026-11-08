# Reviews policy (plain language)

## What this site shows

- **Selected reviews, not all of them.** The full set lives on Nick's Zillow profile (https://www.zillow.com/lender-profile/floresnick/).
  Every block of reviews on the site carries this label, in the same words:
  > **Selected reviews.** Not all reviews are shown. Read all [live count] reviews on Zillow.
  The last sentence links to the Zillow profile. The count is read from Zillow, never typed in.
- **Where the label appears:** next to the one review in the home page hero, over the reviews on the home page, over the reviews on every
  loan, refinance, local and state page, and at the top of `/reviews`, above the list (not in the footer). It is built into the review
  components (`ReviewQuote` and `ReviewList` in `src/noir/Noir.jsx`), so a new place that shows reviews gets it automatically.
- **The Zillow rating** is shown only as "Zillow rating", next to a link to the profile, and says it covers all the reviews on Zillow. It is never
  presented as the average of the reviews shown on a page.
- **Text is word for word.** Reviews are copied from the live source. Nobody edits, shortens or rewords them. Each shows the name, the date, the
  source and a link to where it was posted. Newest first.
- **No review or rating schema** is added to any page.

## How reviews are chosen

1. Source: Nick's Zillow profile, plus a Bankrate review only when it names Nick. Reviews about other loan officers are not used.
2. On loan pages, reviews that match the loan type. On local pages, reviews whose writer lives in that city. On state pages, reviews whose
   writer lives in that state. Newest first, up to three.
3. The hero shows the newest displayed review from a client whose loan closed.
4. Reviews are not chosen by star rating. **One exception, decided by the owner:** the review dated 2026-07-23 (title "Slow and non responding")
   is held back (`display: false`). The public Zillow reply under it shares client file details and makes rate and superlative claims, so it
   needs a compliance review and probably an edit first. Another review is on hold for compliance (`hold`) because it contains a payment-difference
   claim and a superlative.
5. A held-back review is never deleted. It stays in `src/content/reviews.js` and on Zillow.

## Nick's replies

`ownerResponse` is an optional field on each review. It is empty for every review. Nothing from Nick's public Zillow replies is published here.
`[[VERIFY COMPLIANCE ZILLOW REPLY]]` is in `VERIFY-LIST.md`: the public Zillow reply needs a compliance review and likely an edit.

## How to add a review

1. Copy the review from the live source with a script or by copy and paste. Never retype it.
2. Add it to `src/content/reviews.js` with its id, name, location, date, source, link and exact text, `display: true` and `ownerResponse: ''`.
   (`scripts/build-reviews.mjs` does this from saved page text and checks every text against the source.)
3. Run `npm run reviews:live` to refresh the live rating and count, then `npm run build`.
4. To hold a review back, set `display: false` and put a comment above it saying why. Do not delete it.

## For compliance to decide

- Approve the label wording (tagged `[[VERIFY COMPLIANCE]]`).
- Decide a written rule for which reviews to show. Showing a selection is fine when it is clearly labeled and the full set is one click away, but
  a rule that is written down and applied to every review is safer than one that is applied to one review. The FTC's rule on fake and
  suppressed reviews is worth a look.
- Review the public Zillow reply, and the review it answers, before either is shown.
- Check Zillow's and Bankrate's terms for displaying their reviews on another site.

## Known gap

On 2026-11-08 the live Zillow profile page loaded and its headline numbers (4.83, 24 reviews) were read, but its reviews panel returned
"Connection error", so review text could not be re-copied that day. The text on the site was copied on 2026-11-07. Re-copy it before launch.
