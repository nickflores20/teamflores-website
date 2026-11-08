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


## Design System
The design lives in these files. Read them before any UI work, and keep them up to date:
- **PRODUCT.md**: who the site is for, what it is for, and the content constraints.
- **DESIGN.md**: colors, type, layout, components, motion, and the do's and don'ts.
- **NAV-PLAN.md**: the header, menus, home, flow and template patterns, and what is left out.

These override the older navy and gold brand rules at the top of this file (and the Tailwind, gradient, grain and shadow guardrails: this site is plain CSS, flat, with SunnyHill's own green). When rules conflict, the order is:
1. Compliance and content rules (no rates, APRs, payments, loan limits, fee percentages, credit cutoffs or DTI numbers; NMLS numbers, disclosures and Equal Housing on every page; every unconfirmed item is a `[[VERIFY: WHO: what]]` tag).
2. This file's design rules.
3. The Impeccable skill (`.claude/skills/impeccable`) for structure, type, color and critique. Its detector: `.claude/skills/impeccable/scripts/impeccable.cmd detect --json dist src`.
4. The Emil Kowalski skill (`.claude/skills/emil-design-eng`) for motion and small details.
The Taste Skill (design-taste-frontend) is NOT used: it has a Stop hook that runs shell commands and rules that conflict with the compliance rules.

Brand: SunnyHill Financial logo and green from sunnyhillfinancial.com. Use the logo file as supplied, never draw or invent one. Do not name or imitate any other lender.
Banned: gradient text, glows, glass cards, blurred blobs, parallax, floating shapes, emoji, icon-in-a-circle grids, pill badges, fake stats, stock or AI photos, placeholder people icons, heavy rounding, soft shadows. Words never to use: seamless, unlock, elevate, journey, empower, tailored, streamline, "Welcome to", "look no further".
Motion: only what DESIGN.md lists. Ease-out, each under one second, nothing over 300ms on hover and press, nothing at all under reduced motion, no counters, no number motion. CSS plus a 0.4 KB viewport hook: no animation library, no smooth-scroll library. Mobile Lighthouse performance stays at or above 75, layout shift at 0.
Mockup mode: the site is a mockup of the approved site (VITE_MOCK_APPROVED, MOCKUP-MODE.md). Never turn on SITE_LIVE. A live build fails if mock mode is on or a [[VERIFY]] remains.
Icons: Lucide only, one stroke width, inline sprite (src/noir/icons.jsx). Reviews: always with the selected-reviews label (REVIEWS-POLICY.md). Leads: LEADS.md.
Photos: the headshot shows by default; office and closing slots are hidden unless `VITE_PHOTO_SLOTS=on`. Never alter his face, body or background.
Map: the license map comes only from `src/content/states.js` (owner-confirmed in mock mode, `verified: true` otherwise). Never mark a state verified without reading NMLS Consumer Access (VERIFY-STATES.md). Never type a state count into copy.
