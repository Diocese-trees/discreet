# D I S C R E E T · Future Backend & Data Roadmap

**Status:** Planned (pre-Vercel backend phase)

## Phase 1: Contact & Lead Collection
- Replace `mailto:growth.discreet@gmail.com` CTAs on `/partners-brands`, `/roadmap`, and the footer with an in-app intake form.
- Wire submission to a Vercel Serverless Function (`/api/contact`) with validation, honeypot/rate-limiting, and email notification (e.g., Resend) + database storage.

## Phase 2: Persistent Roadmap Dossiers
- Store completed Roadmap Engine calibrations in Postgres (Neon / Supabase via Vercel Marketplace).
- Issue short shareable dossier IDs (e.g., `/roadmap/d/:id`) so links survive clearing `localStorage` and work across devices.
- Optional opt-in email delivery of the 30-60-90 day dossier.

## Phase 3: Server-Side SEO & Dynamic OG Cards
- Migrate from `HashRouter` to `BrowserRouter` with `vercel.json` SPA rewrites.
- Generate route-specific Open Graph metadata at the edge or pre-render routes so WhatsApp, X, Slack, and Discord display the right share card.

## Phase 4: Team, Heroes & Ledger CMS
- Move `src/data/team.ts`, `src/data/heroes.ts`, and `src/data/site.ts` into a lightweight CMS or structured Supabase tables once the Dream Team and Heroes selections are finalized.

## Phase 5: Analytics & Observability
- Enable privacy-respecting analytics (Vercel Web Analytics) to track roadmap completion rate, top unlearn selections, and mobile polarity usage.
