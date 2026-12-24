# D I S C R E E T - Technical Specification

**Version:** 2.0
**Updated:** 2026-12-24 PKT
**Live URL:** `https://growth-discreet.vercel.app`
**Repository:** `https://github.com/Diocese-trees/discreet`

---

## 01 - Architecture Overview
- **Single-language architecture:** TypeScript (`.ts` / `.tsx`) powers both the frontend SPA and Vercel serverless functions.
- **Styling:** Tailwind CSS v4 with root-level CSS custom properties (`data-mode="yang"` Sun / `data-mode="yin"` Moon).
- **Routing:** React Router DOM v7 (BrowserRouter on Vercel, HashRouter on GitHub Pages via `VITE_ROUTER=hash`).
- **Build Outputs:**
  - `npm run build` -> `dist/` (Vercel production)
  - `npm run build:pages` -> `dist-pages/` (GitHub Pages hash-routed backup)
  - `npm run build:offline` -> `dist-offline/` (single-file portable build)

## 02 - Key Routes
- **Core:** `/`, `/why-discreet`, `/mission-vision-goal`, `/who-is-it-for`, `/heroes`
- **Council:** `/master-of-gray`, `/master-of-yin`, `/master-of-yang`, `/mentors`, `/mentors/uncommitted`
- **Tools & Intake:** `/partners-brands`, `/projects-impact`, `/roadmap`, `/ikigai`, `/you`, `/thank-you`
- **Unlisted:** `/notepad` (footer link only, cross-tab synced via `localStorage`)
- **Documentation:** `/docs` and `/docs/:slug` (reads `docs/editorial-v2/*.md` directly via Vite `import.meta.glob`)

## 03 - Backend Endpoints (Vercel Serverless)
- **`/api/contact`:** Zod-validated intake via Resend (`growth.discreet@gmail.com` dry-run fallback when key is unset).
- **`/api/roadmap`:** Optional Neon Postgres persistence using `docs/CONTENT_SCHEMA.sql`.
- **`/api/audio`:** Opt-in ambient sound metadata endpoint (lazy load, no autoplay, no cookies).

## 04 - Security, Privacy & Performance
- **Headers (`vercel.json`):** `CSP`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `noindex,nofollow` (pre-domain).
- **Zero-Data Routes:** `/ikigai`, `/you`, and `/notepad` run client-side with zero outbound tracking.
- **Storage Guard:** `localStorage` calls wrapped in `try/catch` to survive quota or corruption errors.
- **Motion:** Wrapped in `<MotionConfig reducedMotion="user">` across all routes.
- **Supply Chain:** `package-lock.json` locked to `registry.npmjs.org` (`0` vulnerabilities on `npm audit --omit=dev`).
