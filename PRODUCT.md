# Product

<!-- impeccable:product-schema 1 -->

Written from FACTS.md, the audit files, and the design brief. The owner asked for this to be done without an interview,
so every line below is inferred from those files and marked as such where it is not a fact in FACTS.md.

## Platform

web

## Stack

Existing codebase: Vite and React, prerendered to static HTML at build time, hosted on Vercel. Lead form posts to `/api/lead`
(Follow Up Boss and email). Plain CSS, no CSS framework.

## Users

Home buyers and refinance clients in Nevada, mostly around Henderson and Las Vegas. They are usually on a phone, often in the
evening, comparing a few lenders, and unsure what the process involves or what to ask. Their job on the site: understand their
options in plain words, decide whether Nick is someone to call, and take one small step (call, check pricing, get pre-approved,
send a message). Realtors are a later audience. (Inferred from the brief and FACTS.md.)

## Product Purpose

The personal website of Nick Flores Sr., Division Director at SunnyHill Financial (NMLS 422150). It teaches the basics of FHA,
VA, first-time buyer, refinance, conventional and jumbo loans without quoting rates, shows real reviews with dates and links,
and turns visitors into pre-approval requests and phone calls. Success is a visitor who calls or applies knowing what they are
getting into. It must also pass company compliance review before launch.

## Positioning

A real, named loan officer with an office in Henderson who explains each step, and a site where every claim can be checked:
NMLS IDs link to NMLS Consumer Access, reviews carry dates and links to their source, and anything unconfirmed says so. A
neighboring site that pays for rankings or invents proof cannot truthfully copy that.

## Operating Context

Nick is a broker-side loan officer. SunnyHill Financial, Inc. (NMLS 1708856) is a mortgage broker, not a direct lender. Pricing and
applications happen on SunnyHill's own tools (a price tool and an Apply page). Contact: (702) 497-6370, Nick@sunnyhillfinancial.com,
office at 871 Coronado Center Drive, Suite 200, Office 230, Henderson NV (office details and hours still to be confirmed).

## Capabilities and Constraints

- Never state rates, APRs, payments, loan limits, fee percentages, credit score cutoffs, or DTI numbers in text.
- NMLS numbers, "Not a commitment to lend. Subject to underwriting approval.", Equal Housing Opportunity, and a link to NMLS
  Consumer Access appear on every page.
- Anything unconfirmed is a `[[VERIFY]]` tag naming who must answer. See VERIFY-LIST.md. The site stays `noindex` with the DRAFT banner.
- Licensed states are not listed until each is checked by hand on NMLS Consumer Access.
- Reviews come only from the live Zillow and Bankrate pages, are copied exactly, and are never chosen by rating. Not every review is shown.
- No rankings, superlatives, awards, years of experience, bilingual claims, or invented statistics.
- Terms to use: "Division Director", "SunnyHill Financial", "pre-approval is not a commitment to lend".

## Brand Commitments

Name: Nick Flores Sr. Title: Division Director. Voice: first person, plain words, short sentences, no marketing language. The
the palette and logo now come from sunnyhillfinancial.com (green, neutral greys, the company logo file), with Schibsted Grotesk headings and Public Sans body. The owner asked for the structure and flow of a large lender site (see NAV-PLAN.md). The old navy and gold identity, the Warm Noir palette and the "Team Flores" name are retired.

## Evidence on Hand

- Zillow profile: 4.83 out of 5 from 24 reviews, 10 read in full on 2026-11-07. One Bankrate review that names Nick.
- NMLS IDs: individual 422150, company 1708856.
- Official sources linked in copy: HUD, VA, CFPB, Nevada Housing Division (Home Is Possible).
- Absent, and not to be invented: real photographs (a low-resolution headshot only), years of experience, Nick's license list,
  local knowledge about neighborhoods, awards.

## Product Principles

1. Say what is known and what is not. A pending note beats a confident guess.
2. Plain words first. If a sentence needs a loan-officer's vocabulary, explain the term or cut it.
3. Proof must be checkable. Every claim has a source a visitor can open.
4. One clear next step per page. Calls to action stay few and quiet.
5. Look like a person built it. No template habits, no decoration standing in for content.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Text contrast 4.5:1 or better, tap targets at least 44px, a visible focus ring on everything that can be
focused, keyboard-first navigation, and `prefers-reduced-motion` respected. Readers are on phones and may be anxious about money,
so the site must be calm and never use urgency.
