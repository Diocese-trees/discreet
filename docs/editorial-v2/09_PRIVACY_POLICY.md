# D I S C R E E T · Privacy Policy

**Version:** 0.2 (Dormant Draft)
> **Status: DORMANT (Final Legal Review Pending)**
> This document is a draft acknowledged in the website footer. Final legal review is required before full public launch on a custom domain.

---

## 01 · Data Handled Today
- **Client-side `localStorage` only:** Theme polarity (`data-mode`), ambient sound preference (`discreet-sound`), and Roadmap Engine answers stay in the visitor's browser.
- **Zero-data routes:** `/ikigai`, `/you`, and unlisted `/notepad` run locally with no outbound tracking calls.

## 02 · Serverless Endpoints (Vercel)
- **`/api/contact`:** Zod-validated partnership/contact intake routed via Resend (`growth.discreet@gmail.com` fallback). Safe dry-run JSON is returned when `RESEND_API_KEY` is unset.
- **`/api/roadmap`:** Optional shareable dossier ID endpoint backed by Neon Postgres once `DATABASE_URL` is configured.
- **`/api/audio`:** Opt-in ambient sound metadata endpoint; no autoplay and no tracking cookies.

## 03 · Pending Sections Before Final Publication
1. Exact data retention periods and deletion SLA (`growth.discreet@gmail.com`).
2. Third-party processor disclosures (Vercel hosting, Neon Postgres, Resend email delivery).
3. Minors and school student privacy safeguards.
4. Effective date and governing jurisdiction confirmation.
