---
name: Nick Flores Sr. mortgage site
description: Plain, calm, local. Warm Noir: an espresso ink, a warm white page, one clay accent.
colors:
  ink: "#1B1511"
  ink-soft: "#2A211B"
  paper: "#F9F8F5"
  white: "#FFFFFF"
  line: "#D9D5CC"
  muted: "#5C534B"
  clay: "#E2663A"
  clay-deep: "#A8421C"
typography:
  display:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "4rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0em"
  title:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: "2px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "52px"
    padding: "0 28px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "48px"
---

# Design System

## Overview

A person built this, not a brand. The page is a warm white sheet with dark brown ink, set in a sturdy slab serif for headings
and a plain humanist sans for reading. One accent, clay, is used for the single button on a page and for small marks. Everything
is left aligned. Sections differ from one another: a plain statement, a two-column list of links, a numbered list in prose, a
single review set large, a dark contact block. No section is a row of identical cards.

Scene: someone on a phone in the evening, reading about a loan they do not fully understand yet. Light page, large type,
calm contrast, nothing moving that does not need to.

Why not the usual look: cream paper with a high-contrast display serif and a terracotta accent is the most common look of
AI-generated sites, and Instrument Sans and Newsreader sit on the list of reflex fonts. This system keeps the warm brown ink
and clay accent the owner chose, but moves the page to a near-white paper, swaps in Bitter and Public Sans, drops every
decorative label and glow, and lets plain text and a few hairlines do the work.

## Colors

Restrained. Neutrals tinted warm from the ink, plus one accent.

### Primary
- **Ink** `#1B1511`: text, the dark contact band and footer, and the hover state of the button.
- **Clay** `#E2663A`: the one filled button on a page, the selection color, and small marks on dark. Text on clay is ink (5.3:1).

### Neutral
- **Paper** `#F9F8F5`: the page. Chosen to pass Impeccable's cream check; anything warmer than `#F8F7F4` is flagged as the default AI surface.
- **White** `#FFFFFF`: form fields and the review list ground.
- **Line** `#D9D5CC`: hairlines and field borders. **Muted** `#5C534B`: secondary text (7.4:1 on paper).
- **Clay deep** `#A8421C`: links and small accent text on paper (5.0:1). Never use clay itself for text on paper.

### Named Rules
- One filled button per screen. Everything else is a text link.
- No gradients, no glows, no translucent glass, no grain.

## Typography

- **Display and headings: Bitter**, 600. A sturdy slab with a friendly, local-shop feel. Self-hosted, latin subset.
- **Body: Public Sans**, 400 and 500, 18px on desktop and 17px on phones, line height 1.65, measure 65 to 72 characters.
- Headings are sentences or questions, left aligned, balanced. No italics for display, no tracked capitals, no tiny labels above headings.
- Numerals in the calculator and review dates use tabular figures.

### Named Rules
- At most two small all-caps labels on the whole site, and the target is zero.
- Never set text smaller than 14px.

## Layout

- Wrap 1200px, side padding 24px on phones and 48px on desktop. Text measure 720px. One column of reading, with a narrow sidebar on loan pages.
- Spacing on an 8px scale. More space above a heading than below it. Sections are separated by space and, at most, one hairline.
- Vary structure section to section. Allowed patterns: statement, two-column link list, numbered prose list, split with a sticky heading
  (once per page at most), one large review, dark contact block.

## Elevation & Depth

None. Surfaces are flat. Separation comes from space and 1px hairlines. The only dark surfaces are the contact band and the footer.

## Shapes

Corners are square to 2px. No pills, no circles, no rounded cards. Photos, when real ones arrive, are rectangles.

## Components

- **Primary button:** clay fill, ink text, 52px tall. Hover turns it ink with paper text. Press scales to 0.97. Focus is a 2px clay-deep ring, offset 3px.
- **Text link:** clay-deep, 1px underline with a 4px offset that darkens on hover. On dark: paper text, clay underline.
- **Field:** white, 1px line border, 2px radius, 48px tall, 16px text. Labels sit above, always visible.
- **Review:** the text in full, then a small line with name, place, date, and a link to its source. Plain list with hairlines, no carousel, no quote marks as decoration.
- **Pending note:** a dashed 1px box with a small "Pending" word, for every `[[VERIFY]]` tag. It is visibly a draft on purpose.
- **Photo slot:** a dashed box labeled PHOTO SLOT. Hidden unless `VITE_PHOTO_SLOTS=on`. Every page must look finished with the slots off.
- **Top bar:** the name and NMLS number as plain text, five links, one outline button. No logo mark.

## Motion and drawings

Calm and short. Everything below is the whole budget; anything not listed does not move.

- **Hero (Home only):** the headline rises line by line out of a mask (SplitText), then the ridge line draws. About 1.1 seconds, once.
- **Scroll reveal:** a section fades in with a 12px rise, once, 240ms, ease-out.
- **Smooth scroll:** Lenis, gentle (lerp 0.12), started on the first mouse-wheel turn. Off on touch devices and under reduced motion.
- **Drawings** (inline SVG, ink on the page, one clay mark each): the ridge line (Home hero), a house outline drawn by scroll position (Home steps), a thin line between numbered steps drawn as each step enters (first-time buyer page), the Nevada outline with a Henderson dot (Where we lend). One kind of drawing per page.
- **Page change:** a 180ms opacity fade on the main area.
- **Buttons and links:** press scale 0.97 at 160ms, color change at 150ms, hover only on devices that hover.
- **Never:** counters, stats, anything that moves a rate, a payment or a loan number; glows, particles, floating shapes, parallax, looping motion.
- **Rules:** transform, opacity and stroke offset only. Reduced motion shows the final state with no motion and does not even load the animation code. Content is never hidden from search or screen readers (the static HTML is complete; only the headline waits, and a CSS fallback shows it after 1.2s if the script is late). The animation code is its own chunk (GSAP core about 29 KB gzipped; SplitText, ScrollTrigger and Lenis load only where used).
- **Performance gate:** mobile Lighthouse performance must stay at or above 71. If it drops, remove animation until it does not.

## Do's and Don'ts

### Do:
- Keep motion to the budget in the Motion section below. Ease-out only. Nothing over 300ms on hover or press.
- Show every state: hover, focus, active, disabled, error.
- Theme the browser parts: selection, caret, scrollbar, focus ring.
- Keep the DRAFT banner and every `[[VERIFY]]` tag until the owner clears them.

### Don't:
- No gradient text, glows, glass cards, blurred blobs, purple or blue gradients, grain overlays, parallax, floating shapes, particles or looping background motion.
- No emoji, no icon-in-a-circle grids, no rows of three identical cards, no pill badges, no fake stats.
- No stock or AI photos, no placeholder people icons, no drawn imitation of a logo.
- No centered everything, no heavy rounding, no soft drop shadows.
- Never write: seamless, unlock, elevate, journey, empower, tailored, streamline, "Welcome to", "look no further".
