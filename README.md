<p align="center">
  <a href="https://growth-discreet.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/brand/discreet-mark-dark.jpg">
      <img src="public/brand/discreet-mark-light.jpg" alt="D I S C R E E T" width="160">
    </picture>
  </a>
</p>

<h1 align="center">D I S C R E E T</h1>

<h3 align="center">Career advice is not the problem. Direction is.</h3>

<p align="center">
  A learner-built career initiative operating locally in Karachi and online across Pakistan. Minimalist, direct, and grounded in proof of work.
</p>

<p align="center">
  <a href="https://growth-discreet.vercel.app"><img src="https://img.shields.io/badge/Vercel-Live-09090B?style=flat-square" alt="Vercel Live"></a>
  <a href="https://diocese-trees.github.io/discreet/"><img src="https://img.shields.io/badge/GitHub%20Pages-Built-1A1918?style=flat-square" alt="GitHub Pages"></a>
  <a href="docs/BRAND_KIT.md"><img src="https://img.shields.io/badge/Brand%20Kit-v2.0-F4F1EA?style=flat-square" alt="Brand Kit v2.0"></a>
  <img src="https://img.shields.io/badge/Version-v2.0.0--rc1-10B981?style=flat-square" alt="Version v2.0.0-rc1">
</p>

---

## Live Deployments & Ecosystem Repositories

| Surface | Role | Live URL | GitHub Repository |
| :--- | :--- | :--- | :--- |
| **Main Site** | 15 listed routes + 1 unlisted `/notepad` + APIs | [growth-discreet.vercel.app](https://growth-discreet.vercel.app) | [`Diocese-trees/discreet`](https://github.com/Diocese-trees/discreet) |
| **GitHub Pages** | Hash-routed backup build | [diocese-trees.github.io/discreet](https://diocese-trees.github.io/discreet/) | [`Diocese-trees/discreet`](https://github.com/Diocese-trees/discreet) |
| **Documentation** | Brand system and architecture reference | [diocese-trees.github.io/discreet-documentation](https://diocese-trees.github.io/discreet-documentation/) | [`Diocese-trees/discreet-documentation`](https://github.com/Diocese-trees/discreet-documentation) |
| **Resources** | Marks, templates, print assets | [diocese-trees.github.io/discreet-resources](https://diocese-trees.github.io/discreet-resources/) | [`Diocese-trees/discreet-resources`](https://github.com/Diocese-trees/discreet-resources) |
| **Shadow Mirrors** | Read-only backup mirrors | - | `discreet-shadow`, `discreet-shadow-site` |

---

## Website Preview (Sun Light & Moon Dark)

Full screenshot gallery with fix rationale: [`docs/screenshots/GALLERY.md`](docs/screenshots/GALLERY.md) | Audit PDF: [`docs/DISCREET_AUDIT_AND_SCREENSHOTS.pdf`](docs/DISCREET_AUDIT_AND_SCREENSHOTS.pdf)

### Desktop (`1440x900`)

| Page | Sun / Light (Vintage Paper) | Moon / Dark (Obsidian) |
| :--- | :---: | :---: |
| **Landing (`/`)** | ![Landing Light Desktop](docs/screenshots/desktop/01-desk-light.png) | ![Landing Dark Desktop](docs/screenshots/desktop/01-desk-dark.png) |
| **Contact / Partners (`/partners-brands`)** | ![Contact Light Desktop](docs/screenshots/desktop/10-desk-light.png) | ![Contact Dark Desktop](docs/screenshots/desktop/10-desk-dark.png) |
| **Ikigai (`/ikigai`)** | *Capture pending* | *Capture pending* |

### Mobile (`375x812`)

| Page | Sun / Light (Vintage Paper) | Moon / Dark (Obsidian) |
| :--- | :---: | :---: |
| **Landing (`/`)** | ![Landing Light Mobile](docs/screenshots/mobile/01-mob-light.png) | ![Landing Dark Mobile](docs/screenshots/mobile/01-mob-dark.png) |
| **Contact / Partners (`/partners-brands`)** | ![Contact Light Mobile](docs/screenshots/mobile/10-mob-light.png) | ![Contact Dark Mobile](docs/screenshots/mobile/10-mob-dark.png) |
| **Ikigai (`/ikigai`)** | *Capture pending* | *Capture pending* |

---

## Core Features (Brand Kit v2.0)

- **Sun (`yang` - Light / Vintage Paper):** `#F4F1EA` ground, `#1A1918` ink, `#DDD6C8` hairlines, `IBM Plex Serif` + `IBM Plex Sans`, `9999px` pill buttons, `18px 22px 20px 16px` organic cards, and dashed sketched Yin/Yang emblem.
- **Moon (`yin` - Dark / Modern Obsidian):** `#09090B` ground, `#E4E4E7` ink, `Bebas Neue` + `IBM Plex Sans`, strict `0px` sharp squares, flat `1px` rules, and crisp geometric Yin/Yang emblem.
- **Motion & Audio:** Toggle-only Yin/Yang animation (never on scroll), `prefers-reduced-motion` support via `MotionConfig`, and opt-in `Volume2`/`VolumeX` ambient sound toggle (`discreet-sound` in `localStorage`) reading lazily from `/api/audio`.
- **Hall of Heroes (`/heroes`):** 4 Core Foundations (`Jamshed Nusserwanjee Mehta`, `Nazia Hassan`, `Aitzaz Hasan`, `Arfa Karim`), Khawaja Sira state-recognized charter plaque, Domain Directory (`D-01` to `D-11`), and 10 Legacy Mentions.
- **Mentors Council (`/mentors`):** Single-line `THE TABLE.` header, `aspect-square` cards with Hero quotes and LinkedIn links, merged `3 x ?` vacated plates, `ROLL DICE` shuffle, and `/mentors/uncommitted`.
- **Zero-Data Tools:** `/ikigai` (4-pillar interactive stepper with printable worksheet), `/you` (quick scratchpad), and unlisted footer-only `/notepad` (cross-tab synced plain-text/Markdown editor).

---

## 3D Spatial Site Map & Routes

Interactive/layered reference: [`docs/SITEMAP_3D.md`](docs/SITEMAP_3D.md)

```mermaid
flowchart TD
  Root["/ (01 Home · Entrance Layer)"] --> Doctrine["Layer 1: Core Doctrine"]
  Root --> Council["Layer 2: Council Wing"]
  Root --> Tools["Layer 3: Zero-Data Tools & Ledger"]

  Doctrine --> Why["/why-discreet (02)"]
  Doctrine --> Mission["/mission-vision-goal (03)"]
  Doctrine --> Who["/who-is-it-for (04)"]
  Doctrine --> Heroes["/heroes (05)"]

  Council --> Gray["/master-of-gray (06)"]
  Council --> Yin["/master-of-yin (07 · Moon/Obsidian)"]
  Council --> Yang["/master-of-yang (08 · Sun/Paper)"]
  Council --> Mentors["/mentors (09 · THE TABLE.)"]
  Mentors --> Uncommitted["/mentors/uncommitted"]

  Tools --> Partners["/partners-brands (10)"]
  Tools --> Projects["/projects-impact (11)"]
  Tools --> Roadmap["/roadmap (12)"]
  Tools --> Ikigai["/ikigai (13)"]
  Tools --> You["/you (14)"]
  Tools --> ThankYou["/thank-you (15)"]
  Tools -.-> Notepad["/notepad (Unlisted Footer Link)"]
```

| # | Route | Purpose |
| :--- | :--- | :--- |
| 01 | `/` | Home |
| 02 | `/why-discreet` | Why D I S C R E E T / Unlearn |
| 03 | `/mission-vision-goal` | Mission, Vision & Goal |
| 04 | `/who-is-it-for` | Who Is It For |
| 05 | `/heroes` | Hall of Heroes (Foundations, Directory, Legacy) |
| 06 | `/master-of-gray` | Master of Gray |
| 07 | `/master-of-yin` | Master of Yin |
| 08 | `/master-of-yang` | Master of Yang |
| 09 | `/mentors` | Mentors Council (`THE TABLE.`) |
| 10 | `/partners-brands` | Partners & Brands |
| 11 | `/projects-impact` | Projects & Impact |
| 12 | `/roadmap` | Roadmap Engine |
| 13 | `/ikigai` | Ikigai 4-Pillar Instrument |
| 14 | `/you` | You (Blank Scratchpad) |
| 15 | `/thank-you` | Archival Gratitude Letter |
| - | `/notepad` | Unlisted footer-only plain-text/Markdown scratchpad |
| - | `/mentors/uncommitted` | Vacated seats accountability page (`?` plates) |
| - | `*` | 404 fallback |

---

## Tool Stack & Technical Breakdown

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript 5.7, Vite 6, React Router 7 |
| **Styling & Motion** | Tailwind CSS v4, custom polarity tokens, Framer Motion 11 (`MotionConfig`) |
| **Typography** | Self-hosted `@fontsource`: `Bebas Neue`, `IBM Plex Serif`, `IBM Plex Sans` |
| **Validation & Tooling** | Zod, Prettier, `tsc --noEmit` |
| **Serverless APIs** | Vercel Functions (`/api/audio`, `/api/contact`, `/api/roadmap`) |
| **Database & Email** | Neon Postgres (`DATABASE_URL`), Resend (`RESEND_API_KEY`) |

---

## Scripts & Deployment

```bash
npm install
npm run dev            # local development
npm run typecheck      # TypeScript check without emit
npm run format         # Prettier format src/
npm run build          # production build -> dist/
npm run preview        # preview build on :4173
npm run build:pages    # GitHub Pages hash-router build -> dist-pages/
npm run build:offline  # single-file offline build -> dist-offline/
npm run sync:drive     # in-place Google Drive sync via gdrive
```

SEO (`robots.txt`, `sitemap.xml`, OG/canonical tags) is intentionally paused (`noindex,nofollow`) until a custom domain is attached.

---

## Documentation

| File | Purpose |
| :--- | :--- |
| `docs/BRAND_KIT.md` | Canonical Brand Kit v2.0 (colors, fonts, polarity, marks) |
| `docs/BRAND_PERSONALITY.md` | Voice, tone, traits, and decision filter |
| `docs/CONTENT_STRATEGY.md` | Core thesis and editorial guidelines |
| `docs/CONTENT_PILLARS.md` | Five repeatable content pillars |
| `docs/CONTENT_MATRIX.md` | Page-by-page positive/negative framing |
| `docs/FUTURE_ROADMAP.md` | Backend, leads, and dossier persistence plan |
| `docs/CHANGE_TRACKER.md` | Master change log with commit SHAs and priorities |
| `docs/GOVERNANCE.md` | Dormant legal draft |
| `docs/PRIVACY_POLICY.md` | Dormant legal draft |
| `docs/TERMS_AND_CONDITIONS.md` | Dormant legal draft |
| `archive/team-26-members-legacy.ts` | Archived legacy 26-member roster |

---

## Known Limitations

- Backend endpoints (`/api/audio`, `/api/contact`, `/api/roadmap`) are live with safe dry-run fallbacks when `DATABASE_URL` or `RESEND_API_KEY` are unset.
- Pending portraits use clean monogram plates until approved image files are supplied.
- SEO is intentionally paused (`noindex,nofollow`) pre-domain.
- Legal documents remain v0.1 drafts pending final review.

---

## Credits

Design by **Afshan Sohrab** (Master of Yin). Official marks by **Afshan Sohrab & Noorie**.
