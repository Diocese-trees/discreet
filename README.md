# D I S C R E E T

**A career-building initiative. From learner, by learners.**
Operating across schools, colleges, online spaces and ongoing projects.

Live site → **https://diocese-trees.github.io/discreet/**
Documentation → https://diocese-trees.github.io/discreet-documentation/
Resources → https://diocese-trees.github.io/discreet-resources/

---

## What this is

A twelve-page application built as a single argument: career advice is not the problem,
direction is. The site is a room, not a brochure — it reads like a dossier, moves like a
record player, and asks the visitor to choose a polarity before it speaks.

Twenty-eight people hold the collective: six masters, eight mentors, fourteen
creative and operations members. Every one of them has an embedded drawer preview on
the Team page and a standalone landing page of their own.

## Stack

- React 19 + TypeScript 5.7
- Vite 6 (three build profiles: dev, Pages, offline)
- Tailwind CSS v4 plus a hand-written design system in `src/index.css`
- Framer Motion (scroll-linked In'yō rotation, shared layout, `AnimatePresence`)
- React Router 7 (history mode on a server, hash mode on static hosts)
- Self-hosted `@fontsource` families: Bebas Neue, Special Elite, Pinyon Script, Cormorant Garamond
- lucide-react icons and hand-authored SVG geometry in `src/components/Graphics.tsx`

No component library. No gradients. No border radius. One-pixel rules only.

## The twelve pages

| # | Route | Page |
|---|-------|------|
| 01 | `/` | Home |
| 02 | `/why-discreet` | Why D I S C R E E T / Unlearn |
| 03 | `/mission-vision-goal` | Mission · Vision · Goal |
| 04 | `/who-is-it-for` | Who Is It For |
| 05 | `/master-of-gray` | Master of Gray |
| 06 | `/master-of-yin` | Master of Yin |
| 07 | `/master-of-yang` | Master of Yang |
| 08 | `/mentors` | Mentors |
| 09 | `/partners-brands` | Partners & Brands |
| 10 | `/projects-impact` | Projects & Impact |
| 11 | `/roadmap` | Roadmap |
| 12 | `/team` | Team |

Plus `/team/:slug` for each of the twenty-eight members, and a 404 that lists all twelve doors.

## Polarity system

A global toggle sets `data-mode` on the document root:

- **Yin** — black field, white ink
- **Yang** — white field, black ink
- **Gray Equilibrium** — alternating split sections, driven by a CSS `:nth-child(even)` rule

The choice persists in `localStorage`. An SVG In'yō mark rotates with scroll progress and
inverts with the mode. Cards invert on magnetic hover over `0.35s cubic-bezier(0.22,1,0.36,1)`.

## Member dossier system

`src/data/team.ts` is the single source of truth for the roster. Each member record feeds
two surfaces:

1. **Embedded preview** — a split drawer inside `/team` that preserves page scroll, shows
   polarity badge, typewriter quote, domain, capability list and a link out.
2. **Standalone page** — `/team/:slug` with monogram hero, monumental name, role,
   signature philosophy, balance meter, proof, and a typewriter inquiry form.

Adding a member means adding one object to `team` and nothing else.

## Roadmap engine

A four-step instrument — arena, unlearn checklist, skills audit, polarity calibration —
that ends in a monochrome typewriter dossier: a 30/60/90 day plan, recommended guides,
and a venue sequence. The dossier prints to A4 and downloads as a self-contained HTML file.

## Scripts

```bash
npm install
npm run dev            # local development
npm run build          # server build → dist/
npm run preview        # preview the build on :4173
npm run build:pages    # GitHub Pages build → dist-pages/ (hash routing, relative base)
npm run build:offline  # single-file IIFE build → dist-offline/ (opens from file://)
```

## Deployment

The live site is served from the `gh-pages` branch by GitHub Pages.

```bash
npm run build:pages
# publish the contents of dist-pages/ to gh-pages
```

`scripts/finish-pages.mjs` rewrites the base tag to `./` so the bundle works at a
repository sub-path, and `VITE_ROUTER=hash` keeps deep links alive without a 404 fallback.

## Design rules

- UI is restricted to `#000`, `#fff`, `#141414`, `#2B2B2B`, `#6E6E6E`, `#C4C4C4`, `#F4F4F4`.
- Dark plates (`#4A040E` oxblood, `#0A1628` abyss, `#1E1326` aubergine) are used only inside visual frames.
- Bebas Neue for display, Special Elite for typewriter metadata, Pinyon Script for signatures, Cormorant Garamond italic for poetic notes.
- Borders are 1px. Radius is 0. Shadows are not used.

## Attribution

Designed by **Afshan Sohrab** — Master of Yin. The attribution is permanent and appears in
the footer of every page.

---

Built between Karachi and the internet. `growth.discreet@gmail.com`