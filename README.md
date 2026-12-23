<p align="center">
  <a href="https://diocese-trees.github.io/discreet/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Diocese-trees/Diocese-trees/main/assets/discreet-logo-dark.jpg">
      <img src="https://raw.githubusercontent.com/Diocese-trees/Diocese-trees/main/assets/discreet-logo-light.jpg" alt="D I S C R E E T" width="160">
    </picture>
  </a>
</p>

<h1 align="center">D I S C R E E T</h1>

<h3 align="center">Career advice is not the problem. Direction is.</h3>

<p align="center">
  A career-building passion project, from learner, by learners. Operating across schools, colleges, online spaces, and ongoing projects. Built with a closed-off team of Dream 11 (aka the Dream Team). The live website is up and needs an update as the work evolves.
</p>

<p align="center">
  <a href="https://diocese-trees.github.io/discreet/"><img src="https://img.shields.io/badge/Live%20Site-D%20I%20S%20C%20R%20E%20E%20T-111827?style=flat-square&logo=githubpages&logoColor=white" alt="D I S C R E E T Live"></a>
  <a href="https://diocese-trees.github.io/discreet-documentation/"><img src="https://img.shields.io/badge/Documentation-Read-374151?style=flat-square&logo=readthedocs&logoColor=white" alt="Documentation"></a>
  <a href="https://diocese-trees.github.io/discreet-resources/"><img src="https://img.shields.io/badge/Resources-Open%20Kit-4b5563?style=flat-square&logo=figma&logoColor=white" alt="Resources"></a>
</p>

---

## Live Deployments & Ecosystem Repositories

| Surface | Role | Live URL | GitHub Repository |
| :--- | :--- | :--- | :--- |
| **D I S C R E E T Main Site** | 12-page React 19 app, 28 member dossiers, roadmap engine | [diocese-trees.github.io/discreet](https://diocese-trees.github.io/discreet/) | [`Diocese-trees/discreet`](https://github.com/Diocese-trees/discreet) |
| **Documentation** | Executive Report, Tool Stack, Why D I S C R E E T, architecture | [diocese-trees.github.io/discreet-documentation](https://diocese-trees.github.io/discreet-documentation/) | [`Diocese-trees/discreet-documentation`](https://github.com/Diocese-trees/discreet-documentation) |
| **Resources** | SVG marks, fillable A4 dossier, press plates, WOFF2 fonts | [diocese-trees.github.io/discreet-resources](https://diocese-trees.github.io/discreet-resources/) | [`Diocese-trees/discreet-resources`](https://github.com/Diocese-trees/discreet-resources) |

---

## The 60-second tour

- **What it is.** A twelve-page application built as a single argument: career advice is not the problem, direction is. The site is a room, not a brochure. It reads like a dossier, moves like a record player, and asks the visitor to choose a polarity before it speaks.
- **Who holds it.** Twenty-eight people hold the collective: six masters, eight mentors, fourteen creative and operations members. Every one of them has an embedded drawer preview on the Team page and a standalone landing page of their own.
- **Current state.** Passion project being built with a closed-off team of Dream 11 (aka the Dream Team). Live website is deployed on GitHub Pages and needs an update.
- **House rules.** No component library. No gradients. No border radius. One-pixel rules only. No em dashes.

---

## Stack

- React 19 + TypeScript 5.7
- Vite 6 (three build profiles: dev, Pages, offline)
- Tailwind CSS v4 plus a hand-written design system in `src/index.css`
- Framer Motion (scroll-linked In'yo rotation, shared layout, `AnimatePresence`)
- React Router 7 (history mode on a server, hash mode on static hosts)
- Self-hosted `@fontsource` families: Bebas Neue, Special Elite, Pinyon Script, Cormorant Garamond
- lucide-react icons and hand-authored SVG geometry in `src/components/Graphics.tsx`

---

## The twelve pages

| # | Route | Page |
| :--- | :--- | :--- |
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

- **Routes:** **15 listed routes (`01-15`)** plus **1 unlisted footer-only route (`/notepad`)** and a 404 page.
- **Polarity:** **Sun (Light / Vintage Paper `#F4F1EA`)** with `IBM Plex Serif` + organic oval/hand-drawn shapes vs. **Moon (Dark / Modern Obsidian `#09090B`)** with `IBM Plex Sans` + crisp `0px` sharp squares.

---

## Polarity system

A global toggle sets `data-mode` on the document root:

- **Yin**: black field, white ink
- **Yang**: white field, black ink
- **Gray Equilibrium**: alternating split sections, driven by a CSS `:nth-child(even)` rule

The choice persists in `localStorage`. An SVG In'yo mark rotates with scroll progress and inverts with the mode. Cards invert on magnetic hover over `0.35s cubic-bezier(0.22,1,0.36,1)`.

---

## Member dossier system

`src/data/team.ts` is the single source of truth for the roster. Each member record feeds two surfaces:

1. **Embedded preview**: a split drawer inside `/team` that preserves page scroll, shows polarity badge, typewriter quote, domain, capability list, and a link out.
2. **Standalone page**: `/team/:slug` with monogram hero, monumental name, role, signature philosophy, balance meter, proof, and a typewriter inquiry form.

Adding a member means adding one object to `team` and nothing else.

---

## Roadmap engine

A four-step instrument (arena, unlearn checklist, skills audit, polarity calibration) that ends in a monochrome typewriter dossier: a 30/60/90 day plan, recommended guides, and a venue sequence. The dossier prints to A4 and downloads as a self-contained HTML file.

---

## Scripts

```bash
npm install
npm run dev            # local development
npm run typecheck      # TypeScript check without emit
npm run format         # Prettier format src/
npm run build          # server build -> dist/
npm run preview        # preview the build on :4173
npm run build:pages    # GitHub Pages build -> dist-pages/ (hash routing, relative base)
npm run build:offline  # single-file IIFE build -> dist-offline/ (opens from file://)
```

## Strategy, Governance & Legal Docs

- `docs/CONTENT_STRATEGY.md` · Voice, tone, dual framing, and credits
- `docs/CONTENT_PILLARS.md` · Five core content pillars
- `docs/CONTENT_MATRIX.md` · Page-by-page positive/negative matrix
- `docs/FUTURE_ROADMAP.md` · Planned backend, leads, and dossier persistence
- `docs/GOVERNANCE.md` · Dormant (content required)
- `docs/PRIVACY_POLICY.md` · Dormant (content required)
- `docs/TERMS_AND_CONDITIONS.md` · Dormant (content required)
- `archive/team-26-members-legacy.ts` · Archived legacy 26-member roster

## Deployment

- **GitHub Pages:** Served from the `gh-pages` branch.
- **Vercel:** Pre-configured with `vercel.json` SPA rewrites. Live at [growth-discreet.vercel.app](https://growth-discreet.vercel.app). SEO (`robots.txt`, `sitemap.xml`, OG/canonical tags) is intentionally disabled (`noindex,nofollow`) until a custom domain is attached.
- **Credits:** Design by **Afshan Sohrab** · Logo by **Afshan Sohrab & Noorie**.

---

## Versioning & Timestamp

- **Version:** `v2.0.0-rc1`
- **Snapshot Timestamp:** `2026-12-23T22:15:00+05:00` (PKT)
- **Live Vercel:** [growth-discreet.vercel.app](https://growth-discreet.vercel.app)
- **GitHub Source:** [Diocese-trees/discreet](https://github.com/Diocese-trees/discreet)

## Known Limitations & Implementation Notes

- **Static SPA (no live backend yet):** Roadmap Engine dossiers persist only in browser `localStorage` and partnership/contact links use `mailto:`. *Implementation note:* Ready for Vercel Serverless Functions using the pre-built SQL schema (`docs/CONTENT_SCHEMA.sql`) and Zod validators (`src/lib/schema.ts`) once Postgres (Supabase/Neon) and Resend environment variables are configured.
- **Portraits pending for expanded Heroes:** Foundations (`F1`–`F3`), Domain Directory entries, and Legacy Mentions (`L1`–`L10`) currently use clean monogram plates to avoid broken images. *Implementation note:* Drop approved images into `public/plates/` or run `node scripts/sync-heroes-wiki.mjs` to populate verified Wikipedia thumbnails.
- **SEO intentionally paused:** `robots.txt`, `sitemap.xml`, and OG/canonical tags are disabled (`noindex,nofollow`) until a custom domain is attached.
- **Dormant legal documents:** `GOVERNANCE.md`, `PRIVACY_POLICY.md`, and `TERMS_AND_CONDITIONS.md` are linked in the footer as drafts pending final review.
- **Audio UX pending:** Vintage Light Mode sound cues are queued until final audio assets and mute controls are supplied.

---

## Screenshots (Light & Dark Polarity)

| Home (Light / Yang) | Home (Dark / Yin) |
| :---: | :---: |
| ![Home Light](docs/screenshots/home-light.png) | ![Home Dark](docs/screenshots/home-dark.png) |

| Hall of Heroes (Light / Yang) | Hall of Heroes (Dark / Yin) |
| :---: | :---: |
| ![Heroes Light](docs/screenshots/heroes-light.png) | ![Heroes Dark](docs/screenshots/heroes-dark.png) |

Full 15-page multi-screen audit PDF: [`docs/DISCREET_AUDIT_AND_SCREENSHOTS.pdf`](docs/DISCREET_AUDIT_AND_SCREENSHOTS.pdf)

---

## Sitemap (Library Directory)

```text
discreet/
├── 01_home/                  (/)
├── 02_why-discreet/          (/why-discreet)
├── 03_mission-vision-goal/   (/mission-vision-goal)
├── 04_who-is-it-for/         (/who-is-it-for)
├── 05_heroes/                (/heroes · Foundations + Gen Z/Y/X + Legacy Mentions 10)
├── 06_council/
│   ├── master-of-gray/       (/master-of-gray)
│   ├── master-of-yin/        (/master-of-yin · Water / Dark)
│   ├── master-of-yang/       (/master-of-yang · Fire / Light)
│   └── mentors/              (/mentors)
├── 07_ledger/
│   ├── partners-brands/      (/partners-brands)
│   └── projects-impact/      (/projects-impact)
├── 08_roadmap-engine/        (/roadmap)
└── docs/                     (Brand Kit, Personality, Roadmap, Change Tracker, Audit PDF)
```

```bash
npm run build:pages
# publish the contents of dist-pages/ to gh-pages
```
