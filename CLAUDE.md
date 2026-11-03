# CLAUDE.md — Frontend Website Rules

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft (see guardrails below).
- Screenshot your output, compare against reference, fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or user says so.

## Local Server
- **Always serve on localhost** — never screenshot a `file:///` URL.
- Start the dev server: `node serve.mjs` (serves the project root at `http://localhost:3000`)
- `serve.mjs` lives in the project root. Start it in the background before taking any screenshots.
- If the server is already running, do not start a second instance.

## Screenshot Workflow
- Puppeteer is installed at `C:/Users/nateh/AppData/Local/Temp/puppeteer-test/`. Chrome cache is at `C:/Users/nateh/.cache/puppeteer/`.
- **Always screenshot from localhost:** `node screenshot.mjs http://localhost:3000`
- Screenshots are saved automatically to `./temporary screenshots/screenshot-N.png` (auto-incremented, never overwritten).
- Optional label suffix: `node screenshot.mjs http://localhost:3000 label` → saves as `screenshot-N-label.png`
- `screenshot.mjs` lives in the project root. Use it as-is.
- After screenshotting, read the PNG from `temporary screenshots/` with the Read tool — Claude can see and analyze the image directly.
- When comparing, be specific: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px"
- Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing

## Output Defaults
- Single `index.html` file, all styles inline, unless user says otherwise
- Tailwind CSS via CDN: `<script src="https://cdn.tailwindcss.com"></script>`
- Placeholder images: `https://placehold.co/WIDTHxHEIGHT`
- Mobile-first responsive

## Brand Assets
- Always check the `brand_assets/` folder before designing. It may contain logos, color guides, style guides, or images.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.

## Anti-Generic Guardrails
- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.

## Hard Rules
- Do not add sections, features, or content not in the reference
- Do not "improve" a reference design — match it
- Do not stop after one screenshot pass
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo as primary color


## Design System (Warm Noir)
Status: PREVIEW ONLY at `/preview-noir` and `/preview-noir/fha-loans` (noindex, not in sitemap). The live pages still use the navy/gold system above until Nick Sr. approves the preview. After approval, this block replaces the Brand Assets colors and font pairing rules above. All FACTS.md and compliance rules still apply.

**Tone:** trustworthy, local, personal. A neighbor who is also a mortgage expert. Calm, plain words, no pressure, no rate talk.

**Fonts:** Instrument Serif (400, one italic word per headline) for headings. Instrument Sans (400, 500) for body. Never Inter, Roboto, Arial, or system fonts as the design font.

**Palette (CSS variables):** espresso `#17110E` (dark base), bone `#F1EADF` (light base and text on dark), clay `#E2663A` (the one accent: primary buttons and logo sun), peach `#F0B48A` (small details and the italic word on dark), deep clay `#A8421C` (clay text on bone), muted `#5E534B` (body on bone), lines `#CDBFA6` and `#DDD2C0`. One accent per screen. No purple gradients.

**Type scale:** H1 `clamp(52px, 7vw, 92px)` line-height 1.0. H2 `clamp(36px, 4.5vw, 56px)` line-height 1.1. Body 18px desktop and 17px mobile, line-height 1.65. Eyebrows 12px uppercase, letter-spacing 0.14em. Nothing under 12px, small text 14px.

**Spacing:** 8px scale. Max width 1280px. Side padding 80px desktop, 40px tablet, 20px mobile. About 140px between sections on desktop, 72px on mobile.

**Components:**
- Buttons are square (2px radius). One primary per screen: clay fill, espresso text, 56px tall. Secondary is a text link with a 1px underline. Header button is a 1px bone outline, 44px tall.
- Content uses hairline rows and columns, not identical white cards. No drop shadows on every box.
- Hero: full-bleed photo with warm grade, left-to-right dark overlay, slow camera move, light layers (windows, fire pit, pool, skyline), "Pause motion" button.
- Trust bar under the hero: individual NMLS, company NMLS, Equal Housing Opportunity, Zillow reviews link (no numbers, no review text).
- Pending items use the small dashed "Pending confirmation" tag, never loud boxes.
- Mobile: sticky bottom bar with Call and Get Pre-Approved, full-screen menu sheet, tap targets 44px or more.

**Motion:** fade-up once (600ms), color changes 200ms, row arrows slide 6px. Only animate transform and opacity. Respect `prefers-reduced-motion`. No parallax, counters, carousels, pop-ups, or chat bubbles.

**Page rules:** one H1, H2s are borrower questions, the first sentence under each H2 answers it in visible text (no accordions), one clear CTA plus the form, internal links between loan pages, calculator, blog, and pre-approval.

**Copy rules:** no rate numbers, "lowest rates", "best deal", "guaranteed", "approved in minutes", star ratings, review counts, awards, or volume stats. No testimonials unless approved. No em dashes.
