# Review claim flags

Reviews that say or imply speed, rate, price or ranking are not shown in the selected set. Each review in `src/content/reviews.js` has a
`claimFlag` field: the words that triggered the flag (empty when none did). A flagged review has `display: false`. Its text is never edited or
shortened, and it is never deleted from the data. **Compliance decides** whether any flagged review can be shown again; a person then sets its
`display` back to true. The word list is deliberately strict, so some flags are probably harmless (noted below), but the call is compliance's.

Word list: fast, quick, quickly, faster, efficient, efficiently, seamless, seamlessly, smooth, smoothly, best, top, lowest, cheapest, saved, save,
savings, better rate, great rate, low rate, lower rate, record time, in no time.

Flagged on 2026-11-09: **5 reviews**. Shown now: **5 reviews** (Camille M., auggie88, Kim5139, user92780871, andres1manuel). The site shows what
remains and does not pad.

| Review | Source, date | Words | Where they appear | Note |
| --- | --- | --- | --- | --- |
| Anna P. | Bankrate, 2026-10-19 | quick, seamless | "Nick and Andrea made the process quick and seamless." | A speed claim. |
| Anthony Tran | Zillow, 2025-10-10 | best, efficient, faster, seamless, smoothly, top | "feel seamless and efficient", "completed smoothly and even faster than I expected", "always on top of the paperwork", "looked out for my best interests" | A speed claim. "On top of" and "best interests" alone would not be claims. |
| kirchie967 | Zillow, 2015-04-08 | fast | "Nick has always been very fast at getting back to us" | About response time, not closing time. Compliance may clear it. |
| rmcpro6667 | Zillow, 2015-04-07 | top | "stayed on top of all the events that happen" | Probably harmless ("on top of" is not a ranking). Compliance may clear it. |
| rmilay | Zillow, 2015-01-10 | best | "If industry standards highest rating is 'Best in Class'..." | A ranking claim. Also already held (`hold`) for a payment-difference claim. |

Also not shown, for an earlier reason: Mohammad Tehrani (Zillow, 2026-07-23, 1 star), held back at the owner's request per REVIEWS-POLICY.md. Its
rating is stored and counts in the average.

The selected-reviews label and the Zillow link stay next to every block of reviews.
