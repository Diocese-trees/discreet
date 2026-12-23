# D I S C R E E T · Change Tracker System

> **Rule:** Every change (micro edit, fine tune, or major edit) is logged here with a clear description, file(s) changed, file(s) added, a one-line summary, and a priority (`P0` critical, `P1` high, `P2` medium, `P3` low). Applies equally to one-line requests and detailed briefs.

## Priority Legend
- **P0 — Critical:** Build blockers, broken flows, severe hygiene/security issues.
- **P1 — High:** Core UI/UX glitches, data integrity errors, key architecture changes.
- **P2 — Medium:** Visual polish, documentation, brand alignment, supporting tools.
- **P3 — Low:** Minor copy tweaks, formatting, housekeeping.

---

## Completed Changes Log

| # | Commit | Type | Priority | One-Line Change | Description | File(s) Changed | File(s) Added / Deleted |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | `ed09d47` | Major | **P0** | Regenerate clean `package-lock.json` | Replaced 166 `registry.npmmirror.com` URLs with official `registry.npmjs.org` so `npm ci` and Vercel builds pass. | `package-lock.json` | — |
| 02 | `ed09d47` | Micro | **P0** | Remove all em-dashes | Replaced remaining `—` characters in meta titles with `·` so repo has `0` em-dashes. | `index.html` | — |
| 03 | `ed09d47` | Fine-tune | **P1** | Fix invisible `START THE ENGINE` CTA | Set `borderColor: 'var(--bg)'` and `color: 'var(--bg)'` on inverted portal card button so it is legible in all polarities. | `src/pages/Home.tsx` | — |
| 04 | `ed09d47` | Micro | **P1** | Fix portal index number, separator, and `?` | Changed Roadmap portal label `11` to `12`, added eyebrow `·` separator, fixed missing `?` in hero question. | `src/pages/Home.tsx` | — |
| 05 | `ed09d47` | Major | **P1** | Archive legacy 26-member roster | Copied full legacy team data into `archive/` before restructuring the Dream Team roster. | — | **Added:** `archive/team-26-members-legacy.ts` |
| 06 | `ed09d47` | Fine-tune | **P2** | Update credits, location, socials, legal links | Credited Afshan Sohrab & Noorie for logo, updated Karachi/online Pakistan copy, removed dead social badges, linked dormant legal docs, fixed dossier capitalization & copy redundancy. | `src/components/Layout.tsx`, `src/data/site.ts`, `src/pages/MasterGray.tsx` | — |
| 07 | `ed09d47` | Major | **P2** | Add Vercel rewrite, strategy & dormant legal docs | Added SPA rewrite config, content strategy/pillars/matrix, future backend roadmap, and dormant Privacy/Terms/Governance placeholders. | `src/lib/meta.ts` | **Added:** `vercel.json`, `docs/CONTENT_STRATEGY.md`, `docs/CONTENT_PILLARS.md`, `docs/CONTENT_MATRIX.md`, `docs/FUTURE_ROADMAP.md`, `docs/GOVERNANCE.md`, `docs/PRIVACY_POLICY.md`, `docs/TERMS_AND_CONDITIONS.md` |
| 08 | `a4777d9` | Fine-tune | **P1** | Make sticky header solid opaque | Changed `.nav` background to `var(--bg)` so scrolled content never bleeds behind header. | `src/index.css` | — |
| 09 | `a4777d9` | Fine-tune | **P1** | Fix Ikigai Venn label collisions | Expanded SVG `viewBox` to `360×360` and moved all four outer labels clear of circle strokes. | `src/pages/MasterYang.tsx` | — |
| 10 | `a4777d9` | Fine-tune | **P1** | Deduplicate Arfa Karim & add Legacy Mentions | Replaced duplicate `genZ` Arfa Karim seat with `TENTATIVE` reserved seat and added `legacyMentions` data. | `src/data/heroes.ts` | — |
| 11 | `e090f03` | Major | **P1** | Render Legacy Mentions on `/heroes` | Added `LEGACY MENTIONS / 05` row (`Siddhartha`, `Marcus Aurelius`, `Socrates`, `Diogenes`, `Albert Camus`). | `src/pages/Heroes.tsx` | — |
| 12 | `a6cac0b` | Major | **P2** | Remove SEO & add supporting tools | Removed `robots.txt`, `sitemap.xml`, OG/canonical tags; set `noindex,nofollow` until custom domain; installed `zod` & `prettier`, added `typecheck` & `format` scripts. | `index.html`, `package.json`, `package-lock.json`, `src/lib/meta.ts` | **Deleted:** `public/robots.txt`, `public/sitemap.xml` |
| 13 | `de2ab48` | Fine-tune | **P2** | Declutter footer & sharpen serif typography | Increased footer padding/gaps, switched footer links & credits to anti-aliased `Cormorant Garamond`, bumped `.footer-base` legibility. | `src/index.css` | — |
| 14 | `b8ff5e3` | Fine-tune | **P3** | Sync `README.md` with repo changes | Documented new scripts, `docs/`, `archive/`, Vercel prep, SEO status, and credits. | `README.md` | — |
| 15 | `6f6a8e8` | Major | **P2** | Add Brand Kit, Personality, Roadmap & 3D Sitemap | Created foundational `.md` docs reflecting Bebas Neue, IBM Plex Serif/Sans, Fire/Water polarity, and library-directory structure. | — | **Added:** `docs/BRAND_KIT.md`, `docs/BRAND_PERSONALITY.md`, `docs/SITE_ROADMAP.md`, `docs/SITEMAP_3D.md` |
| 16 | `405f698` | Major | **P2** | Upgrade Brand Kit & Personality to v2.0 | Rebuilt both docs modeled on the Advegen v2.0 deck/guide architecture, tailored strictly to D I S C R E E T. | `docs/BRAND_KIT.md`, `docs/BRAND_PERSONALITY.md` | — |
| 17 | `d3d23c5` | Major | **P1** | Generate 15-page Multi-Screen Audit PDF | Captured 48 live uncropped screenshots (Desktop + Mobile, Light + Dark) with real DOM telemetry and unbiased findings. | — | **Added:** `docs/DISCREET_AUDIT_AND_SCREENSHOTS.pdf` |
| 18 | `bf83495` | Major | **P1** | Add official Light & Dark brand marks | Stored official amber (Light/Fire) and monochrome (Dark/Water) clasped-hands marks in `public/brand/` and updated Brand Kit v2.0. | `docs/BRAND_KIT.md`, `docs/CHANGE_TRACKER.md` | **Added:** `public/brand/discreet-mark-light.jpg`, `public/brand/discreet-mark-dark.jpg` |
| 19 | `dc35529` | Major | **P1** | Deploy official marks + dark-mode glitch | Wired `discreet-mark-light.jpg` and `discreet-mark-dark.jpg` into `Logo.tsx`, removed duplicate clipped wordmark, added subtle Water dark-mode glitch animation. | `src/components/Logo.tsx`, `src/index.css`, `docs/CHANGE_TRACKER.md` | — |
| 20 | *(next)* | Major | **P0** | Archival Paper / Obsidian surfaces + IBM Plex split | Switched Light Mode to `#F4F1EA` archival paper (`IBM Plex Serif`), Dark Mode to `#09090B` obsidian (`IBM Plex Sans`), installed `@fontsource/ibm-plex-serif` & `ibm-plex-sans`. | `src/index.css`, `src/main.tsx`, `package.json`, `package-lock.json` | — |
| 21 | *(next)* | Fine-tune | **P1** | Collapse mobile header to 58px & show polarity toggle | Hid wrapped `.nav-cta-bar` on mobile so header stays one crisp `58px` row; kept `.pol-toggle` permanently visible on mobile. | `src/index.css` | — |
| 22 | `5c98fc4` | Fine-tune | **P1** | Scope glitch to chrome & add `MotionConfig` | Scoped `yin-glitch` strictly to decorative chrome (never body text); wrapped app in `<MotionConfig reducedMotion="user">`. | `src/index.css`, `src/App.tsx`, `docs/CHANGE_TRACKER.md` | — |
| 23 | *(next)* | Major | **P2** | Add theme-agnostic Content & Intake schema | Created Postgres SQL schema (`content_items`, `intake_submissions`, `roadmap_dossiers`) and matching Zod validators in `src/lib/schema.ts`. | `docs/CHANGE_TRACKER.md` | **Added:** `docs/CONTENT_SCHEMA.sql`, `src/lib/schema.ts` |
| 24 | `a2744d2` | Fine-tune | **P2** | Add portfolio & social link fields to `Member` | Extended `Member` type with optional `portfolioUrl`, `linkedinUrl`, and `socials` for verified outbound links. | `src/data/team.ts` | — |
| 25 | `fe7834f` | Fine-tune | **P1** | Dual-mode hand-drawn vs. modern shape language | Applied hand-drawn organic ink borders + dashed rules in Vintage Light (`yang`), crisp geometric `2px` precision in Modern Dark (`yin`), removed box shadows, ensured smooth polarity transitions. | `src/index.css`, `docs/CHANGE_TRACKER.md` | — |
| 26 | `baf350a` | Micro | **P1** | Replace Abdul Sattar Edhi with Ansar Burney | Replaced `F2` seat in `foundations` with Ansar Burney (`AB` monogram plate pending approved portrait). | `src/data/heroes.ts`, `docs/CHANGE_TRACKER.md` | — |
| 27 | `fb8e713` | Fine-tune | **P1** | Expand Legacy Mentions to 10 figures | Added `Al-Khwarizmi`, `Ibn Sina`, `Ibn Battuta`, `Alexander the Great`, and `Sun Tzu` alongside the existing 5 legacy entries on `/heroes`. | `src/data/heroes.ts`, `docs/CHANGE_TRACKER.md` | — |
| 28 | `ceb61f7` | Major | **P1** | Apply Hall of Heroes blocklist & add wiki sync script | Removed blocked names (`Hasan Raheem`, `Fatima Bhutto`, `Rahat Fateh Ali Khan`), added `Nazia Hassan`, `Shah Abdul Latif Bhittai`, `Noor Jehan`, and added `scripts/sync-heroes-wiki.mjs`. | `src/data/heroes.ts`, `docs/CHANGE_TRACKER.md` | **Added:** `scripts/sync-heroes-wiki.mjs` |
| 29 | `bd924c7` | Major | **P1** | Lock 50/50 4 Foundations & add Omissions Policy / Breakdown | Locked `F1–F4` (`Jamshed Nusserwanjee Mehta`, `Nazia Hassan`, `Aitzaz Hasan`, `Arfa Karim`), created `docs/HEROES_BREAKDOWN.md` (with Khawaja Sira charter note) and `docs/OMISSIONS_POLICY.md` (with Master of Gray omission note). | `src/data/heroes.ts`, `docs/CHANGE_TRACKER.md` | **Added:** `docs/HEROES_BREAKDOWN.md`, `docs/OMISSIONS_POLICY.md` |
| 30 | `544357f` | Major | **P1** | Render expansive Domain Directory on `/heroes` | Added 23 more entries across `D-01` Music, `D-02` Art & Imagery, `D-03` Literature, `D-04` Social Change & Civic Leadership, and `D-05` Tech & Science beneath the 4 Foundations. | `src/data/heroes.ts`, `src/pages/Heroes.tsx`, `docs/CHANGE_TRACKER.md` | — |
| 31 | `da0faec` | Fine-tune | **P2** | Version timestamp, backup snapshot & known limitations | Added `v2.0.0-rc1` (`2026-12-23T22:15:00+05:00`) timestamp and Known Limitations with implementation notes to `README.md`; created local backup snapshot. | `README.md`, `docs/CHANGE_TRACKER.md` | — |
| 32 | `d4a221f` | Fine-tune | **P1** | Add `dormant.md` & expand wiki sync script to 21 slugs | Created root `dormant.md` archive (0 em-dashes) and updated `scripts/sync-heroes-wiki.mjs` with all 21 verified Wikipedia slugs. | `scripts/sync-heroes-wiki.mjs`, `docs/CHANGE_TRACKER.md` | **Added:** `dormant.md` |
| 33 | `babe00d` | Major | **P1** | Finalize `/heroes` with balloon tooltips & expand/collapse controls | Added dual-mode 2-line balloon-top hover/focus tooltips on all Hero cards, scroll cue label, and expand/collapse toggle button for the Domain Directory. | `src/pages/Heroes.tsx`, `src/index.css`, `docs/CHANGE_TRACKER.md` | — |
| 34 | `592bca8` | Major | **P1** | Polish `/mentors` Council | Created `src/data/mentors.ts` with `MentorRecord` schema, removed Hamza/Ahmed Waqar Mohsin/Syed Kawish Raza (archived to `dormant.md`), added unique Hero quotes, `aspect-square` cards with LinkedIn links, one-line `THE TABLE.` header, and Council Policy footer strip. | `src/pages/Mentors.tsx`, `dormant.md`, `docs/CHANGE_TRACKER.md` | **Added:** `src/data/mentors.ts` |
| 35 | `9578063` | Major | **P1** | Add `/mentors/uncommitted` route & link | Created `src/pages/MentorsUncommitted.tsx` with deliberate `?` plates, registered route in `src/App.tsx`, updated `/mentors` label/subcopy and footer link `[ UNCOMMITTED SEATS (?) ]`. | `src/App.tsx`, `src/pages/Mentors.tsx`, `docs/CHANGE_TRACKER.md` | **Added:** `src/pages/MentorsUncommitted.tsx` |
| 36 | *(next)* | Major | **P1** | Add `/thank-you` letter, 2-row quiet footer & zero em-dashes | Created `src/pages/ThankYou.tsx`, collapsed footer to 2 quiet rows with Afshan Sohrab & Noorie gratitude credit, removed last literal em-dash from `dormant.md`. | `src/App.tsx`, `src/components/Layout.tsx`, `dormant.md`, `docs/CHANGE_TRACKER.md` | **Added:** `src/pages/ThankYou.tsx` |

---

## Template for New Entries
```markdown
| 18 | `<sha>` | Micro / Fine-tune / Major | **P0/P1/P2/P3** | One-line summary | Clear description of what changed and why. | `path/to/changed` | **Added/Deleted:** `path/to/file` |
```
