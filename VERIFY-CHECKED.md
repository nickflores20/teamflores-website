# Official-source check of the HUD, VA, Nevada Housing Division and CFPB tags

Checked on 2026-11-08 against the official pages named below. A tag was removed only when the sentence it sat on matches what the
source says. Where a sentence had no source link, one was added. Everything else is still tagged in `VERIFY-LIST.md`.

Some official pages did not load for the checker (the HUD page `hud.gov/buying/loans` returned only its header, and
`answers.hud.gov` pages returned an error). For those I used search results from the same official domains. A person should
open each link once before launch.

## Removed (confirmed)

| Tag | Sentence checked | Source |
| --- | --- | --- |
| HUD: confirm FHA is open to both first-time and repeat buyers | "First-time buyers use FHA loans. So do people who have owned before." | HUD: FHA-insured mortgages are available to first-time homebuyers and existing homeowners (hud.gov, "Loans" and "Buying a Home") |
| HUD: current occupancy rules | "An FHA loan is for a home you will live in. It is not meant for investment properties." | HUD Handbook 4000.1: FHA single-family programs are limited to owner-occupied principal residences, and FHA does not insure investment properties for private investors, with limited exceptions. Link added |
| HUD: the conditions that go with it, and the current rule | "HUD says your down payment can be as low as 3.5 percent of the purchase price." | HUD states a low down payment "as low as 3.5% of the purchase price" for first-time buyers, and a minimum required investment of at least 3.5 percent of the adjusted value. The sentence already tells the reader to check HUD's rule. **This sentence is still a number; see the note below** |
| HUD: how the upfront and monthly premiums work today | "You pay part of it up front, and you pay part of it each month." | HUD: an upfront premium added to the mortgage plus an annual premium collected monthly. Link added |
| VA: separate direct loan program | VA also has a direct loan program | va.gov names "VA-backed or VA direct home loan" and "VA direct and VA-backed Veterans home loans" |
| VA: current service requirements | "VA decides who qualifies, based on your service history. ... You still need to meet the lender's rules on income, credit, and the property." | va.gov eligibility: a COE shows you qualify "based on your service history and duty status"; you also need satisfactory credit, sufficient income and a valid COE. Link added |
| VA: confirm this plain-words description (entitlement) | "Entitlement is the part of a loan that VA backs. Your COE shows what you have. It affects how much a lender can lend." | VA: entitlement is "the amount of your VA loan guaranty"; the COE shows your basic entitlement and prior entitlement used; it influences what a lender will offer. Link added |
| VA: current occupancy and minimum property requirements | "VA has its own property requirements and its own appraisal process. The home also has to be a place you plan to live in." | VA: you "will live in the home you're buying"; VA minimum property requirements and a VA appraisal apply (benefits.va.gov). Link added |
| VA: which refinance options exist today and how they work | "Yes, VA has refinance options for eligible borrowers." | va.gov lists an interest rate reduction refinance loan and a cash-out refinance loan. Link added |
| HUD and VA: which options exist today and who qualifies (refinance page) | "Yes, FHA and VA each have refinance options for eligible borrowers." | HUD Handbook 4155.1: FHA insures streamline, rate-and-term and cash-out refinances. VA as above |
| HUD and VA: current rules for each (cash-out page) | "Yes, both programs have cash-out options for eligible borrowers." | HUD Handbook 4155.1 (cash-out refinances, owner-occupied) and va.gov (cash-out refinance loan) |
| NHD: current program names and what each one covers | "Its site talks about down payment help for first-time buyers, a version for buyers who are not first-time, and one for teachers." | homeispossiblenv.org names Home Is Possible for first-time buyers, for non-first-time buyers, and for teachers |
| CFPB: confirm the right to cancel and how long it lasts | "For many refinances on the home you live in, the law gives you a short time after closing to cancel." | CFPB: on a refinance of your principal dwelling you can rescind until midnight of the third business day after the three required events. The sentence gives no number. Link added |

Also removed from the home page comparison table: the FHA "how you pay" tag (premiums, as above) and the VA "how you pay" tag
(the page says the funding fee is one-time, that some borrowers are exempt, and there are closing costs, which the VA page confirms).

## Kept (could not confirm), and why

| Tag | Reason |
| --- | --- |
| HUD: current rules for how long mortgage insurance lasts and when it can end | The sentence only asks the reader a question. HUD says the duration depends on loan type, term and loan-to-value, but I did not find the current rule to state |
| HUD: FHA loan limits for Clark County; minimum down payment and credit score guidelines; mortgage insurance amounts and how long they last | These are placeholders for numbers the site must not state. They stay until Nick and compliance decide how to point to HUD's tools |
| VA: which documents VA asks for | The COE page was not checked for its document list |
| VA: current entitlement rules (can it be used more than once) | The VA entitlement page does not address reuse or restoration |
| VA: current funding fee rules and exemptions (va-loans page) | The sentence says the fee depends on "the type of service". VA's fee page lists loan type, loan amount, first or later use and down payment, not type of service. The wording needs a person to decide |
| VA: loan limits and entitlement rules for Clark County; funding fee amounts and exemptions | Placeholders for numbers the site must not state |
| NHD: whether any other Nevada programs should be listed; current eligibility rules; how each program works, including repayment; which programs work with which loans | The Housing Division page does not state repayment, eligibility details or loan types. The "up to 5%" figure on that page is not used on this site |

## Note on the 3.5 percent figure

`/fha-loans` still says HUD allows a down payment as low as 3.5 percent. HUD does say that, so the tag was removed. It is a
percentage in the text, though, so if you want no percentages anywhere, that sentence should become "HUD sets a minimum down
payment. Check HUD's site for the current rule." Say the word and I will change it.
