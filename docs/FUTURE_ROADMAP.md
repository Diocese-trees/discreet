# D I S C R E E T - Future Roadmap

**Version:** 2.0 (Lean Stack Baseline)
**Updated:** 2026-12-24 PKT
**Budget Target:** $0/month (Vercel Hobby + Neon Free + Resend Free + GitHub Pages)

---

## 01 - Active Phase (Live)
- Dual-mode polarity: Sun (`#F4F1EA` Vintage Paper, organic radii) and Moon (`#09090B` Obsidian, `0px` sharp squares).
- 15 listed routes + unlisted `/notepad` + `/mentors/uncommitted` + `/docs/:slug` native documentation reader.
- Standalone HTML documentation preview (`docs/editorial-v2-review.html`) maintained alongside `/docs`.
- Serverless endpoints deployed on Vercel: `/api/audio`, `/api/contact`, `/api/roadmap`.
- Security headers live in `vercel.json` (`CSP`, `nosniff`, `DENY`, `Referrer-Policy`, `noindex,nofollow`).

## 02 - Immediate Next Steps (Low Effort)
- Add `RESEND_API_KEY` on Vercel and rotate the Neon `neondb_owner` password before public intake.
- Prune 3 retired font packages from `devDependencies` (`@fontsource/cormorant-garamond`, `@fontsource/pinyon-script`, `@fontsource/special-elite`).
- Supply approved portraits to replace pending Hero and Mentor monogram plates.
- Upload compressed royalty-free ambient loops to `public/audio/` for the lazy `<audio>` toggle.

## 03 - Medium Term (Post-Content Lock)
- Connect Neon Postgres (`docs/CONTENT_SCHEMA.sql`) to `/api/roadmap` and `/api/contact` for shareable `/roadmap` dossiers.
- Add recorded Ikigai explainer videos into the reserved slot on `/ikigai`.
- Finalize dormant legal documents (`PRIVACY_POLICY.md`, `TERMS_AND_CONDITIONS.md`, `GOVERNANCE.md`).
- Upgrade `src/pages/Docs.tsx` with inline Markdown bold/code/table rendering and theme-matched scrollbar parity.

## 04 - Custom Domain & Launch Cutover
- Attach custom domain on Vercel.
- Re-enable SEO (`robots.txt`, `sitemap.xml`, canonical URLs, Open Graph tags).
- Keep GitHub Pages (`build:pages`) and single-file offline (`build:offline`) builds as permanent backups.
