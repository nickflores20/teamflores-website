# DEMO_NOTES.md

Safe to show. Nothing is deployed, nothing is indexed, and in demo mode no lead leaves the machine.

## Run it
```
npm run dev      # http://localhost:3000, live reload
npm run demo     # builds, then serves the built site with DEMO_MODE=1 (the form validates but sends nothing)
```

## What works live
- 23 pages in one Warm Noir design: home, loan pages (FHA, VA, first-time buyer, down payment help, refinance, cash-out refinance, conventional, jumbo),
  local pages (Henderson, Las Vegas, plus Summerlin and Southern Highlands as drafts), reviews, where we lend, about, contact, privacy, calculator.
- Reviews from the live Zillow and Bankrate pages, with dates and links.
- The contact form: validation, SSN-like text rejected, honeypot, consent box. In demo mode it shows "Demo mode. Nothing was sent."
- The calculator, blank until a visitor types numbers.
- Redirects from every old URL, a 404 page, sitemap, robots files, titles, descriptions, canonical tags.
- The DRAFT banner and `noindex` on every page.

## What is a placeholder
- Photos: every PHOTO SLOT (the headshot is a low-resolution draft).
- Every `[[VERIFY]]` note (see VERIFY-LIST.md): office hours, licensed states, local details, program rules.
- The domain (`PLACEHOLDER-DOMAIN.example`).
- Licensed states: none are listed until each is checked on NMLS Consumer Access.

## Five-minute walkthrough for Nick Sr.
1. Home: headline, rating, the one review, the photo slot.
2. FHA loans: question headings, answers in the first sentence, the sources, the pending notes.
3. Henderson: how thin the page is on purpose, and what Nick needs to supply.
4. Reviews: the dates, the links, and the note that not every review is shown.
5. Contact form and a phone view (resize the window to 375px).

What we need from him is in VERIFY-LIST.md.
