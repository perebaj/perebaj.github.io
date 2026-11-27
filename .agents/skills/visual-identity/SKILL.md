---
name: visual-identity
description: >-
  Visual identity, color palette (Amazon-98), typography, Bayer color-bitmap
  dithering ranges, CV bounding boxes, iconography, and copy rules for
  perebaj.github.io (jojo). Use before adding or editing chapters, cards,
  photos, diagrams, icons, or pages on this site.
---

# Visual Identity — perebaj.github.io (jojo)

Design system and visual conventions for Jonathan's (`jojo`) personal site. Every new visual, card, photo, or copy update must stay consistent with these rules.

## 1. Color Palette — Amazon-98

Light paper-like surfaces paired with deep forest ink, emerald accents, and high-contrast hardware LEDs.

| Token | Hex | Role |
| --- | --- | --- |
| `--mata-deep` | `#071A13` | Deep forest canvas (dark cards, canvas backgrounds, favicon base) |
| `--mata` | `#0C291E` | Primary ink, borders (`2px solid`), hard offset shadows |
| `--folha` | `#1F7A4C` | Primary emerald accent (hardware traces, healthy telemetry, borders) |
| `--ceu` | `#27C4B8` | Teal accent (data streams, scan beams, radar rings) |
| `--sol` | `#F5B700` | Gold LED highlight (focus states, callouts, microchip pins) |
| `--guarana` | `#E84A27` | Coral alert accent (anomalies, PII leaks, peak emphasis) |
| `--areia` | `#EDF2EC` | Primary page & card background |
| `--areia-alt` | `#DFEAE0` | Subtle hover / alternate surface |
| `--ink-muted` | `#244638` | Secondary body copy |

Bayer dithering quantizes strictly to the 7-color RGB palette:
`#071A13`, `#0C291E`, `#1F7A4C`, `#27C4B8`, `#F5B700`, `#E84A27`, `#EDF2EC`.

## 2. Typography & Surfaces

- **Display headings:** `Chakra Petch` (600/700)
- **Body copy:** `IBM Plex Sans` (400–700)
- **Labels, dates, telemetry, badges:** `IBM Plex Mono` (400–600)
- **Borders & shadows:** Crisp `2px solid var(--mata)` with hard pixel shadows (`4px 4px 0 var(--mata)` / `2px 2px 0 var(--mata)`). Avoid soft blurs, rounded SaaS gradients, or glassmorphism.

## 3. Bayer Color-Bitmap & Animation Rules

The site uses 4×4 ordered Bayer dithering with gentle breathing animations. Keep pixelation restrained so detail and faces stay recognizable:

- **Timeline photos (`BREATHE_STEPS`):** `1px` to `4px` max (`[1, 1, 2, 2, 3, 4, 3, 2]`). Never go to `6px` or `8px` — faces become unrecognizable. Hover or tap always reveals the crisp original photo.
- **Procedural bitmap cards (`RESEARCH_STEPS` / `AUDITOR_STEPS`):** `1px` to `3px` max (`[1, 2, 2, 3, 2, 2]`).
- **Text on dithered art:** Never bake small text into a dithered canvas. Render crisp monospace labels in a separate SVG overlay layer above the `<canvas>` so labels stay 100% legible at every step.
- **Dense data visuals** (e.g., 52-week GitHub contribution calendar): Render as crisp vector SVG, never pixelated or dithered.

## 4. Group Photo Detection Boxes (`cv-bbox`)

- Group photos identify Jonathan with a YOLO-style neon green box (`#22ff66`) and monospace confidence tag (`jojo 0.97`–`0.99`).
- Coordinates (`x`, `y`, `w`, `h`) are percentages of the rendered `4:3` `object-fit: cover` container (accounting for `focalY`), not raw image pixels. Always visually verify bounding boxes against the exact `4:3` crop before shipping.

## 5. Brand Mark, Navigation & Favicon

- **Header brand:** `jojo` (never `jojo / perebaj`) next to the glowing LED square.
- **Homepage links:** Keep blog links and X/Twitter out of the homepage header, hero, chapters, and footer.
- **Favicon:** **JJ Microchip** (`public/favicon.svg` + `64×64` `public/favicon.png` fallback). When updating the favicon, bump the cache-busting query string (`?v=N`) in both `src/pages/index.astro` and `src/components/BaseHead.astro`.

## 6. Copy & Language

- Write all visible copy, captions, and link labels in **English** (including institution names like `Federal University of São Carlos`, `University of São Paulo`, `Project Boitatá`, `TOPUS Aerospace Projects`).
- Keep authentic proper nouns and cultural titles intact: `UFSCar`, `USP`, `São Carlos`, `Boitatá`, `TOPUS`, `PATOS`, `A República`, and `Mathématiques sans Frontières` (original French title).
- Technical stack at OllyGarden is **Go** (do not list Rust).

## 7. Review Before Shipping

- Before committing and pushing new visuals, diagrams, icons, or major copy rewrites, generate a preview image (or propose the exact copy) and wait for approval.
- Verify every change with `npm run build` before pushing to `main` (GitHub Actions deploys automatically to `https://perebaj.github.io/`).
