# D I S C R E E T · Site Roadmap

**Live URL:** https://growth-discreet.vercel.app  
**Team:** `diocese-trees-projects`

## Phase 1: Visual & Navigation Overhaul
- Switch fonts to **Bebas Neue**, **IBM Plex Serif**, and **IBM Plex Sans**.
- Replace heavy shapes and excessive tables with a simplified **library-directory / file-system** layout for header, navigation, index, and footer.
- Implement **Fire** icon for Light mode and **Water** icon for Dark mode, plus subtle dark-mode glitch animation.
- Add deliberate scroll-break transitions as psychological pacing.
- Apply restrained accent palette (bright red, neon yellow, green, cyan, teal, emerald) only where emphasis matters.
- Integrate official Logo & Don'ts once supplied.

## Phase 2: Complete Screenshot Guide & 3D Sitemap
- Capture full desktop + mobile screenshots across all 12 routes and archive them for review.
- Maintain `docs/SITEMAP_3D.md` and consider an interactive WebGL/CSS 3D sitemap view on `/sitemap` or inside the Index.

## Phase 3: Team, Heroes & Content
- Finalize trimmed Dream Team roster in `src/data/team.ts`.
- Complete tentative Heroes & Legacy Mentions with approved portraits.
- Populate dormant legal documents (`GOVERNANCE.md`, `PRIVACY_POLICY.md`, `TERMS_AND_CONDITIONS.md`).

## Phase 4: Backend & Custom Domain
- Add Vercel Serverless Functions for contact/partnership intake and lead capture (`zod` validation).
- Persist Roadmap Engine dossiers in Postgres (Neon/Supabase) with short shareable IDs.
- Attach custom domain and re-enable SEO (`robots.txt`, `sitemap.xml`, OG/canonical tags).
