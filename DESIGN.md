---
name: Nick Flores mortgage site (SunnyHill Financial)
description: A premium lender site: big bold headlines, roomy sections in alternating bands, rounded photos and cards, one soft shadow, SunnyHill green.
colors:
  ink: "#2E2E2E"
  muted: "#5F5F5F"
  paper: "#FAFAFA"
  warm: "#F1EFEB"
  white: "#FFFFFF"
  line: "#DAD7D0"
  green: "#1E771E"
  green-deep: "#103714"
  sun: "#FAC03B"
  sun-deep: "#8A6200"
  star-empty: "#E4E1DA"
  star-empty-line: "#8F8B83"
  green-bright: "#73C13F"
  error: "#B3261E"
  error-on-dark: "#FFC2B3"
  error-border-on-dark: "#FF9D85"
  green-tint: "#F3F8F3"
  hatch-tint: "#E3F1D9"
  map-gray: "#E4E4E4"
  map-deep: "#2C5B31"
  hairline: "rgba(0, 0, 0, 0.08)"
  chip-scrim: "rgba(0, 0, 0, 0.35)"
  tile-scrim: "rgba(24, 28, 24, 0.9)"
  state-hover: "rgba(30, 30, 30, 0.14)"
  shadow-tint-soft: "rgba(15, 40, 18, 0.06)"
  shadow-tint: "rgba(15, 40, 18, 0.08)"
  shadow-tint-wide: "rgba(15, 40, 18, 0.07)"
  shadow-tint-deep: "rgba(15, 40, 18, 0.18)"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "4.75rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  caption:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  small:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
  subhead:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  section-small:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  display-small:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  display-medium:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  fallback-body:
    fontFamily: "Public Sans Fallback"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  fallback-display:
    fontFamily: "Schibsted Grotesk Fallback"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  small: "8px"
  card: "24px"
  image: "28px"
  field: "14px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  section: "128px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 32px"
  button-primary-hover:
    backgroundColor: "{colors.green-deep}"
    textColor: "{colors.white}"
  card-float:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "56px"
---

# Design System

## Overview

A premium national-lender feel with one real person on it. Big, bold, tightly set headlines. Roomy sections that alternate between near-white, a warm light gray and
one deep green band. Photos and cards with large rounded corners. One soft, layered shadow, used only on cards that float. Pill buttons. SunnyHill green is the brand color.
The structure follows the standard pattern of a large lender: a translucent sticky header over a top bar, a full-width hero with a floating "Get started" card, photo tiles for the
three paths, split sections, a sticky "how it works", a map band, reviews, a framed "Meet Nick", a closing call to action. See NAV-PLAN.md.

It is state-first: Nick lends in many states, so the hero, the menus and the map lead with states, and the Nevada places live under the Nevada page.

Scene: someone on a phone in the evening, comparing a few lenders. Light page, large type, calm contrast, one clear next step.

## Colors

Taken from sunnyhillfinancial.com and checked for contrast.

- **Green** `#1E771E`: buttons, links, small marks. White on it is 5.66:1.
- **Forest green** `#103714`: the dark bands (the states map band, video posters) and their text. Its hue (126 degrees) is taken from the green hill in the logo (`#46864C`, 128 degrees); it is a darker shade of the same green, not a new hue. White on it is 13.3:1, sun yellow on it is 8.3:1.
- **Bright green** `#73C13F`: only on deep green and ink, never as text on light surfaces.
- **Ink** `#2E2E2E`, **muted** `#5F5F5F`: text (12.8:1 and 6.0:1 on the page).
- **Paper** `#FAFAFA` and **warm light gray** `#F1EFEB`: alternate section bands. **White**: cards, fields. **Line** `#DAD7D0`: hairlines and borders.
- **Sun yellow** `#FAC03B`, the exact most common yellow in the logo file: the only accent. It is used for review stars and tiny highlights (the active step marker), never for text and never on a button. It is 1.6:1 on white, so a star always has a darker outline (`sun-deep` `#8A6200`, 5.5:1 on white and 4.8:1 on the warm band), an empty star has a gray outline (`#8F8B83`, 3.4:1), and the rating is also in words for screen readers and in the text next to it.
- Sampled from the logo and not used: its dark teal text color `#1F3942`. The site keeps ink `#2E2E2E` so there is no extra hue.

Rules: one filled green button per area. No gradient text, no glows, no gradients behind text. Photos are never tinted beyond the shared light grade.

## Typography

- **Headlines: Schibsted Grotesk Bold**, tracking -0.03em to -0.035em. Hero 64 to 72px on desktop. Section titles 40 to 48px. Card titles 24px.
- **The ramp is closed:** 14, 16, 18, 20, 24, 32, 40, 48, 56, 72 and 76px (0.875, 1, 1.125, 1.25, 1.5, 2, 2.5, 3, 3.5, 4.5 and 4.75rem). Fluid sizes use two of those as their ends. Nothing is set between them.
- **Body: Public Sans**, 18 to 20px, line height 1.65, measure about 65 to 72 characters. Both fonts self-hosted, with size-matched fallbacks so nothing reflows.
- Nothing set smaller than 14px. No italics for display, no all-caps labels.

## Layout

- Wrap 1200px (the hero band runs full width). Side padding 24px on phones, 48px on desktop.
- **96 to 140px** of vertical padding per section on desktop (`clamp(64px, 9vw, 128px)`), about 64px on phones.
- Every home section has a different layout: a hero with a floating card, photo tiles, a split, a sticky how-it-works, a dark band, a reversed split, reviews, a framed profile, a closing band. No centered text column over a blank band.
- **Header:** a white top bar (name and NMLS, phone, Apply now) over a translucent white main row with a blur and a hairline border once the page scrolls. Sticky.

## Elevation & Depth

One soft layered shadow (`--shadow-float`) on floating cards only: the hero card, the "Your loan officer" card, menus. Everything else is flat, separated by space, bands and 1px lines. No glows.

## Shapes

Cards 24px. Photos and image bands 28px. Fields 14px. Small marks (the checklist boxes, a pending note) 8px. Buttons, tabs and the segmented control are pills.

## Components

- **Primary button:** a green pill, white text, 56px tall. Hover turns it deep green. Press scales to 0.97. On dark bands it is bright green with ink text.
- **Floating Get started card:** white, 24px radius, soft shadow: a segmented control (Buying, Refinancing, Access equity), a state dropdown (Nick's states first, then other SunnyHill states, then all others), a pill button. The goal and state carry into /get-started.
- **Mega menu:** a white 24px panel under the tab with a Popular list, a Licensed states column (Buy only) and a Get started box. Hover, click, touch and Enter or Space open it. Escape closes it.
- **Tabs and segmented control:** pills. Arrow keys, Home and End work.
- **Photo tiles:** large rounded photos with the title and one line on top of a plain dark panel at the bottom (no gradient), one link each.
- **Map band:** deep green, the map with its fill animation, the legend and the plain list.
- **Comparison table, FAQ, steps, review list, pending notes, the map:** as before (see the sections below).

## Motion

Small and short. Ease-out only (`cubic-bezier(0.23, 1, 0.32, 1)`), each piece under one second, nothing over 300ms on hover and press. Only transform and opacity move.
No animation library, no smooth-scroll library. Under reduced motion every drawing and every line is shown finished and nothing plays.

- **Page change:** a 180ms opacity fade on the main area. **Section fade:** 240ms with a 12px rise, once. **Tabs:** a 160ms fade. **Mega menu:** a 140ms fade. **Buttons:** press scale 0.97 at 160ms.
- **Home hero:** the house photo settles from 1.05 to 1 (900ms), the two people photos rise 20px 80ms apart, the card rises 12px. The headline is never delayed, so the largest paint is not. The state word in the headline cycles through Nick's states (2.5s each, a 240ms slide and fade, two loops, paused on hover and focus, aria-hidden; the H1 in the HTML is one plain sentence; nothing cycles under reduced motion).
- **Map (signature):** when it scrolls into view the states fill outward from Nevada (Nick's states by distance, 70ms apart), then the states only SunnyHill is licensed in (14ms apart). About a second. A hovered or focused state lifts 4px. Clicking, or Enter, opens a small panel (who is licensed, the state page, the housing agency); Escape closes it.
- **Calculator picture:** the two knobs slide and the three bars grow when it scrolls into view. The picture has no numbers, no dollar signs and no percentages.
- **How it works:** four steps and a line that draws from each to the next as it enters view, beside a card drawn in code that changes with the step in view (a chat bubble, a list of papers, a house outline, a key). No numbers, no day counts.
- **Headings and photos:** a section heading reveals through a mask once (640ms); the Meet Nick photo reveals from its left edge once (900ms).
- **Path tiles:** the photo zooms to 1.05, the tile lifts 4px and its shadow deepens, on hover and on keyboard focus.
- **Get started:** each question slides and fades in (260ms); Back slides the other way; the progress bar eases forward.
- **Loan pages:** a 3px green line under the header fills as the page is read (CSS scroll-driven animation, with a small passive scroll listener where that is not supported).
- **Reviews on Home:** a sideways row with snap and soft edge fades, moved by the visitor (touch, trackpad, keys or two buttons). Nothing auto-advances.
- **Never:** counters, anything that moves a rate, a payment or a loan number; parallax, looping motion, glows, particles, floating shapes.
- **How it is built:** the finished state is what the HTML shows. After load, anything below the fold is "armed" and `is-in` plays it once (`src/noir/useReveal.js`, about 0.4 KB). With reduced motion nothing is armed.
- **Performance gate:** Home mobile Lighthouse performance stays at or above 90 (median of 6), LCP under 2.5s, layout shift at 0. The motion CSS is about 2.4 KB gzipped; there is no animation library (GSAP was not needed).

## Icons

Lucide only (ISC license). One set, one stroke width (1.75), three sizes (16, 20, 24). Drawn once in a hidden inline SVG sprite and used with `<Icon />` (`src/noir/icons.jsx`);
only the icons listed there are in the bundle. Decorative (aria-hidden), in the text color or green, aligned to the text. No icon fonts, no icons in circles.

## Mockup mode

The site shows how it will look once everything is approved (`VITE_MOCK_APPROVED`, on by default; see MOCKUP-MODE.md). The banner reads "Draft mockup, not approved." `[[VERIFY]]` notes stay in the page
source but are hidden on screen (`?showTags=1` reveals them). A live build fails if mock mode is on or any `[[VERIFY]]` remains.

## The license map

Dark green: Nick Flores is licensed. Hatched light green: only SunnyHill Financial is licensed. Gray: neither. The legend says "Nick Flores is licensed" and "SunnyHill Financial is licensed".
The sentence under the legend is required: "A loan officer must be licensed in the state where the home is. Nick lends only in the states shaded solid green." Hover and focus show the state's name and group. Nick's states link to their pages.
Shading comes only from `src/content/states.js`. Never hardcode a state count.

## Photos

The headshot is the only person shown by face, at its native size (336 x 424) or smaller. Stock photos (no recognizable faces, no casino, Strip, flags or military images, no fake signs) come through `scripts/make-stock.mjs` (STOCK-IMAGES.md). A page without its photo shows none.

## Do's and Don'ts

### Do:
- Keep motion to the Motion section above. Ease-out only, under 300ms, off under reduced motion.
- Show every state: hover, focus, active, disabled, error.
- Keep the DRAFT banner and every `[[VERIFY]]` tag until the owner clears them.
- Light a state on the map only when its row in `src/content/states.js` is `verified: true` (see VERIFY-STATES.md).
- Use the logo file as supplied. It still needs SunnyHill's brand approval (a [[VERIFY]] note in the footer says so).

### Don't:
- No rates, APRs, payments, loan limits, fee percentages, credit cutoffs or DTI numbers in text. No "approved" or "qualified" wording.
- No gradient text, glows, blurred blobs, parallax, floating decorative shapes, particles or looping background motion. (A translucent blurred header is allowed.)
- No emoji, no icon-in-a-circle grids, no pill badges, no fake stats, no stock or AI photos, no drawn imitation of a logo.
- No glows, no more than the one soft shadow, no gradient text.
- Never write: seamless (outside copied reviews), unlock, elevate, journey, empower, tailored, streamline, "Welcome to", "look no further".
- Never name or imitate another lender's brand, logo, colors, photos, wording or code.
