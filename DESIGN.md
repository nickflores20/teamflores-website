---
name: Nick Flores Sr. mortgage site (SunnyHill Financial)
description: A clean lender site: white page, bold sans headlines, SunnyHill green, one person on it.
colors:
  ink: "#2E2E2E"
  muted: "#5F5F5F"
  paper: "#FAFAFA"
  white: "#FFFFFF"
  line: "#CCCCCC"
  green: "#1E771E"
  green-bright: "#73C13F"
  error: "#B3261E"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, Public Sans, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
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
rounded:
  md: "8px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    height: "52px"
    padding: "0 28px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "48px"
---

# Design System

## Overview

A clean lender site with one person on it. White page, large bold headlines, generous space, flat surfaces, thin dividers,
simple rounded buttons, almost no shadow. Colors and the logo come from sunnyhillfinancial.com: its green, its neutral greys, its
logo file. Navigation and flow follow the standard pattern of a large lender: a two-part sticky header with mega menus, a hero
with the loan officer's photo, tabbed comparisons, a guided Get started flow, a multi-column footer. See NAV-PLAN.md.

Scene: someone on a phone in the evening, reading about a loan they do not fully understand yet. Light page, large type,
calm contrast, one clear next step.

## Colors

Taken from sunnyhillfinancial.com, then checked for contrast. No shade was adjusted: they pass as they are.

- **Green** `#1E771E` (the site's button green): buttons, links, small marks. White on it is 5.66:1; on the page it is 5.33:1.
- **Bright green** `#73C13F` (the site's light green): only on dark surfaces (the contact band, the footer, the menu sheet), where it passes. Never as text on a light surface (2.1:1).
- **Ink** `#2E2E2E` and **muted** `#5F5F5F` (the site's text greys): text. 12.8:1 and 6.0:1 on the page.
- **Paper** `#FAFAFA` page, **white** for fields and panels, **line** `#CCCCCC` for 1px dividers.
- The logo's yellow sun appears only inside the logo file. It is not a UI color.

Rules: one filled green button per area. No gradients, glows or glass. Error text on light surfaces is `#B3261E`.

## Typography

- **Headings: Schibsted Grotesk**, 700, tight tracking (-0.02em to -0.03em), self-hosted, one weight (25 KB).
- **Body: Public Sans**, 400 to 600, 18px on desktop and 17px on phones, line height 1.65, measure about 65 to 72 characters. Self-hosted.
- No Inter, Roboto, Arial or system fonts. No serif, no italics for display.

## Layout

- Wrap 1200px, side padding 24px on phones and 48px on desktop. Reading column 40rem, with a narrow sidebar on loan pages.
- 8px spacing scale. Sections are separated by space and one hairline.
- Header: a white top bar (name and NMLS, phone, Apply now) and a main row (logo, tabs). Sticky. Under 768px the top bar goes and a sticky bottom bar (Call, Apply now) appears.
- Patterns: hero with headshot at the right, tabs, tables, plain link lists, FAQ accordions, a "fit" block with a green rule, a dark contact band, a dark footer.

## Elevation & Depth

None. Surfaces are flat. Separation is space and 1px lines. The only dark surfaces are the contact band, the footer and the phone menu sheet. The mega menu is a white panel with a 1px border.

## Shapes

Buttons, fields, tabs panels, notices and menus have an 8px radius. No pills, no circles, no heavy rounding.

## Components

- **Primary button:** green fill, white text, 8px radius, 52px tall. Hover turns it ink. Press scales to 0.97. On dark surfaces it is bright green with ink text.
- **Mega menu:** a white panel under the tab: a "Popular" list on the left, a "Get started" box on the right. Opens on hover, click, touch or Enter and Space. Closes on Escape, outside click or leaving. Focus returns to the tab.
- **Tabs:** underline tabs with arrow-key, Home and End support. Every panel is in the HTML.
- **Comparison table:** plain, hairlines, stacks into labeled blocks on phones. Every cell is sourced or tagged.
- **Get started flow:** one question per screen, a thin progress bar, a Back button, 72px choices.
- **Map:** gray states, green only for verified ones, arrow keys move between states, a plain list below.
- **Pending note:** a dashed 1px box with a small "Pending" word, for every `[[VERIFY]]` tag. It is visibly a draft on purpose.
- **Photo slot:** a dashed box labeled PHOTO SLOT. Hidden unless `VITE_PHOTO_SLOTS=on`.

## Motion

Small and short. Ease-out only (`cubic-bezier(0.23, 1, 0.32, 1)`), each piece under one second, nothing over 300ms on hover and press. Only transform and opacity move.
No animation library, no smooth-scroll library. Under reduced motion every drawing and every line is shown finished and nothing plays.

- **Page change:** a 180ms opacity fade on the main area. **Section fade:** 240ms with a 12px rise, once. **Tabs:** a 160ms fade. **Mega menu:** a 140ms fade. **Buttons:** press scale 0.97 at 160ms.
- **Home hero:** the headline rises in once (420ms), then the support line (300ms) and the buttons fade in. The headline is never hidden, so the largest paint is not delayed.
- **Map (signature):** when it scrolls into view the states fill in: Nick's states one by one (45ms apart), then the states only SunnyHill is licensed in (12ms apart). Finishes in under a second.
- **Calculator picture:** the two knobs slide and the three bars grow when it scrolls into view. The picture has no numbers, no dollar signs and no percentages.
- **How it works:** four steps and a line that draws from each to the next as it enters view. No day counts.
- **Never:** counters, anything that moves a rate, a payment or a loan number; parallax, looping motion, glows, particles, floating shapes.
- **How it is built:** the finished state is what the HTML shows. After load, anything below the fold is "armed" and `is-in` plays it once (`src/noir/useReveal.js`, about 0.4 KB). With reduced motion nothing is armed.
- **Performance gate:** mobile Lighthouse performance stays at or above 75, layout shift at 0.

## Icons

Lucide only (ISC license). One set, one stroke width (1.75), three sizes (16, 20, 24). Drawn once in a hidden inline SVG sprite and used with `<Icon />` (`src/noir/icons.jsx`);
only the icons listed there are in the bundle. Decorative (aria-hidden), in the text color or green, aligned to the text. No icon fonts, no icons in circles.

## Mockup mode

The site shows how it will look once everything is approved (`VITE_MOCK_APPROVED`, on by default; see MOCKUP-MODE.md). The banner reads "Draft mockup, not approved." `[[VERIFY]]` notes stay in the page
source but are hidden on screen (`?showTags=1` reveals them). A live build fails if mock mode is on or any `[[VERIFY]]` remains.

## The license map

Dark green: Nick Flores is licensed. Hatched light green: only SunnyHill Financial is licensed. Gray: neither. The legend says "Nick Flores is licensed" and "SunnyHill Financial is licensed".
The sentence under the legend is required: "A loan officer must be licensed in the state where the home is. Nick lends only in the states marked dark." Hover and focus show the state's name and group. Nick's states link to their pages.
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
- No gradient text, glows, glass cards, blurred blobs, parallax, floating shapes, particles or looping background motion.
- No emoji, no icon-in-a-circle grids, no pill badges, no fake stats, no stock or AI photos, no drawn imitation of a logo.
- No heavy rounding, no soft drop shadows.
- Never write: seamless (outside copied reviews), unlock, elevate, journey, empower, tailored, streamline, "Welcome to", "look no further".
- Never name or imitate another lender's brand, logo, colors, photos, wording or code.
