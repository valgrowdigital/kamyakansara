# Kamya Kansra — Portfolio

Static HTML/CSS/JS portfolio site. No build step. Open `index.html` or serve the folder.

## Run locally

Any static server works. Two easy options:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then visit `http://localhost:8000`.

## Deploy

Drag the folder to **Netlify** / **Vercel** / **GitHub Pages**. There is no build command.

## Structure

```
.
├── index.html                              # Home — hero, manifesto, work index, contact
├── about.html                              # About page
├── work/
│   ├── sadu-majlis.html                    # 01 — reference pattern
│   ├── design-house-courtyard.html         # 02
│   ├── residential-villa.html              # 03 — includes construction timeline
│   ├── design-build-hub.html               # 04
│   ├── public-library.html                 # 05
│   ├── urban-waste-management.html         # 06
│   └── explorations.html                   # 07
├── assets/
│   ├── css/style.css                       # All styles
│   ├── js/main.js                          # Sticky nav, reveal, scroll progress, hover preview
│   └── images/projects/<slug>/             # Page renders extracted from the PDF (01.jpg, 02.jpg…)
└── README.md
```

## Images

Every project page already uses the corresponding pages from
`KamyaKansra_Portfolio-2026.pdf`, rendered at 150 DPI as JPGs (~300–500 KB each).
They're displayed as "plates" — like flipping through the printed monograph.

To **replace a plate** with a real photograph or higher-res render later:
overwrite the file at `assets/images/projects/<slug>/0X.jpg` and update the
`alt` text in the corresponding HTML.

To **regenerate** all page renders from the PDF:

```bash
pdftoppm -jpeg -jpegopt quality=82 -r 150 KamyaKansra_Portfolio-2026.pdf /tmp/kp
# then copy /tmp/kp-NN.jpg files into the right project folders (see comments in HTML)
```

## Design system

- **Background:** bone `#FAF8F4`
- **Text:** warm charcoal `#1A1A1A`
- **Accent:** sand `#B8896A` (used sparingly — numerals, hover, italics)
- **Rule:** `#E4DFD5`
- **Serif:** Fraunces (display, body emphasis)
- **Sans:** Inter (UI, captions, eyebrows)
- **Motif:** vertical line groups (`.sadu`, `.sadu-divider`) — echo Al Sadu weaving from the PDF cover

## Adding the remaining six project pages

Use `work/sadu-majlis.html` as the template. Each page follows the same three-act structure:

1. `.project-hero` — number, title, location
2. Full-bleed hero `<figure class="project-image project-image--full">`
3. `.meta-block` — location / year / status / role
4. `.act` blocks — **Concept**, **Process**, **Outcome**
5. `.project-nav` — prev / next (wrap 07 → 01)

For **Project 03 (Residential Villa)**, drop in the `.timeline` component
(see `style.css`) with six steps: Jan 2025 · April · July · Sept · Dec 2025 · Feb 2026.

---

## Scroll & hover effects on the work index

The "Selected Work" list isn't static — three layered effects activate as the user moves
through it. All are gated by `prefers-reduced-motion` and `hover: hover` queries.

1. **Per-row scroll progress.** Each row's `--p` custom property eases from 0 → 1 as it
   sweeps from the bottom of the viewport into the upper third. The numeral slides up,
   the title eases in from the right, the metadata fades to full opacity, and a thin
   **sand-coloured rule draws across the row** from left to right. Updates via rAF on
   scroll — cheap, never blocks input.
2. **Cursor-following preview.** Hovering a row reveals a square plate of that project
   pinned near the cursor. It uses a lerp easing (factor 0.18) so it trails the cursor
   like a paper insert. Disabled on touch devices.
3. **Underlining hover.** The standard text-underline hover is still there — a 700ms
   indent + sand-colour shift on the whole row.

To wire a new project row into the preview system, just add a `data-preview="…"`
attribute pointing at the thumbnail you want to show.

## Key design decisions

- **Static HTML, no framework.** Per request. Edits are direct; deploy is one drag.
- **Two fonts only** — Fraunces + Inter, loaded from Google Fonts with `preconnect`.
- **The Sadu motif is generative-feeling but deterministic** — every nth line shifts colour
  (sand) or opacity, so the rhythm reads as woven, not random.
- **Animations gated to scroll.** No fade-ins on first paint. `IntersectionObserver` adds
  `.is-in` once an element scrolls into view; first-paint above the fold reveals after
  microtask via `transition-delay`. `prefers-reduced-motion` short-circuits all of it.
- **No gradients, no orbs, no glassmorphism.** The only `backdrop-filter` is a *very* soft
  blur on the sticky nav so text stays legible — remove it if it feels too modern.
- **Editorial typographic scale.** Hero clamps from 2.6rem → 7.5rem; body copy in serif at
  generous line-height. Long-form is in Fraunces, UI labels in Inter caps.
- **Hover state on the work list** indents the row 1.25rem and shifts to sand. Slow easing
  (500ms) keeps it from feeling clicky.

## What's left to customise

- Real imagery (everywhere `placehold.co` appears).
- The six remaining project pages — pattern is set in `work/sadu-majlis.html`.
- An OG image per project (currently referenced as `og.jpg` in the head, but not yet shipped).
- A favicon — none included yet.
- Optional: pull in real Instagram/social links in the footer.
- Optional: a `/work` index page if you ever want it separate from the home index — right
  now the work list lives on the homepage at `#work`.
