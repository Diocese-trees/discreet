# D I S C R E E T - Tech Stack (Lean Baseline)

**Version:** 2.0
**Updated:** 2026-12-24 PKT
**Constraint:** Limited programming languages and minimal active libraries.

---

## 01 - Languages (Only 2 Active)
- **TypeScript** (`.ts` / `.tsx`) - UI, routing, Markdown parsing, serverless APIs
- **CSS** - Tailwind v4 utilities and dual-theme design tokens

*(Plain **Markdown** stores content/docs; **SQL** is used only in `docs/CONTENT_SCHEMA.sql` for Neon Postgres.)*

## 02 - Runtime Dependencies
| Package | Version | Purpose |
| :--- | :--- | :--- |
| `react` / `react-dom` | `^19.0.0` | Component rendering |
| `react-router-dom` | `^7.1.1` | Client-side routing (`/`, `/docs/:slug`, etc.) |
| `framer-motion` | `^11.15.0` | Accessible UI & polarity transitions |
| `lucide-react` | `^0.469.0` | Crisp SVG icons |
| `@fontsource/ibm-plex-sans` | `^5.3.1` | Self-hosted UI font |
| `@fontsource/ibm-plex-serif` | `^5.3.1` | Self-hosted editorial body font |
| `zod` | `^4.6.7` | Request payload validation |
| `resend` | `^6.51.2` | Transactional email intake |

## 03 - Dev & Build Dependencies
| Package | Version | Purpose |
| :--- | :--- | :--- |
| `vite` + `@vitejs/plugin-react` | `^6.0.5` / `^4.3.4` | Bundler, HMR, code splitting |
| `typescript` | `~5.7.2` | Static type checking |
| `tailwindcss` + `@tailwindcss/vite` | `^4.0.0` | CSS framework |
| `@fontsource/bebas-neue` | `^5.1.0` | Self-hosted display header font |
| `prettier` | `^3.10.3` | Code formatting |

## 04 - Retired Packages (Safe to Remove)
- `@fontsource/cormorant-garamond`
- `@fontsource/pinyon-script`
- `@fontsource/special-elite`

## 05 - External Services ($0/mo Tier)
- **Vercel Hobby** - Hosting, serverless APIs, security headers
- **GitHub + GitHub Pages** - Source control & hash-routed backup build
- **Neon Postgres** - Optional serverless database (`DATABASE_URL`)
- **Resend** - Transactional email delivery (`RESEND_API_KEY`)
- **Google Drive (`gdrive` CLI)** - In-place document sync via `npm run sync:drive`
