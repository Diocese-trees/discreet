# D I S C R E E T · Resend & Neon Setup & Troubleshooting Guide

**Created:** `2026-12-24T01:50:00+05:00` (PKT)  
**Account:** `growth.discreet@gmail.com`  
**Live Vercel Project:** `discreet` (`https://growth-discreet.vercel.app`)  
**Rule:** Never commit or paste API keys, database passwords, or raw connection strings into chat, Git, or Google Drive.

---

## 01 · Neon Postgres Setup (Database)

- **Account:** `growth.discreet@gmail.com` (plan: `free`, Neon CLI profile: `DEFAULT`)
- **Project ID:** `orange-sea-28766705`
- **Organization ID:** `org-round-wind-22464055`
- **Console:** `https://console.neon.tech/app/projects/orange-sea-28766705/`
- **Vercel Env Var:** `DATABASE_URL` (saved encrypted across `production`, `preview`, `development` on `2026-12-24T01:49+05:00`)
- **Schema File:** `docs/CONTENT_SCHEMA.sql` (`content_items`, `intake_submissions`, `roadmap_dossiers`)

### Quick Troubleshooting (Neon)
1. **Check CLI login:** Run `neon me -o json` (should show `growth.discreet@gmail.com`).
2. **If password was pasted in chat:** Rotate the role password in Neon Console → Roles, then update `DATABASE_URL` in **Vercel → `discreet` → Settings → Environment Variables**.
3. **If `/api/roadmap` returns fallback JSON:** Confirm `DATABASE_URL` exists in Vercel env vars and trigger a redeploy.

---

## 02 · Resend Setup (Email API)

- **Account:** `growth.discreet@gmail.com` (free tier: `3,000` emails/month, `100`/day, `$0`)
- **Package Installed:** `resend` (wired inside `api/contact.ts` on `2026-12-24T01:39+05:00`)
- **Default Recipient:** `CONTACT_EMAIL` or `growth.discreet@gmail.com`
- **Default Test Sender:** `RESEND_FROM` or `D I S C R E E T <onboarding@resend.dev>`
- **Vercel Env Var Needed:** `RESEND_API_KEY` (not yet set in Vercel or local terminal)

### Quick Troubleshooting (Resend)
1. **If `/api/contact` returns `{ ok: true, sent: false }`:** `RESEND_API_KEY` is missing on Vercel. Add it in **Vercel → `discreet` → Settings → Environment Variables** and redeploy.
2. **Sending without a custom domain:** Use `onboarding@resend.dev` as `RESEND_FROM` and only send test emails to `growth.discreet@gmail.com`.
3. **After buying a custom domain:** Verify a subdomain (e.g., `mail.<yourdomain>`) in Resend, add DNS records (SPF/DKIM/DMARC), and update `RESEND_FROM`.

---

## 03 · Timestamped Action Log

| Timestamp (PKT) | Service | Action | Status |
| :--- | :--- | :--- | :--- |
| `2026-12-24T01:39+05:00` | Resend | Installed `resend` and wired `api/contact.ts` with safe fallback (`672e771`) | **Done** |
| `2026-12-24T01:44+05:00` | Neon | Installed Neon CLI `9.23.0` globally | **Done** |
| `2026-12-24T01:48+05:00` | Neon | Authenticated `DEFAULT` profile as `growth.discreet@gmail.com` | **Done** |
| `2026-12-24T01:49+05:00` | Neon / Vercel | Saved encrypted `DATABASE_URL` in Vercel (`production`, `preview`, `development`) | **Done** |
| `Pending` | Resend / Vercel | Add `RESEND_API_KEY` to Vercel Environment Variables & test send | **Pending** |
| `Pending` | Neon | Rotate password in Neon Console (after prior chat paste) & update Vercel | **Recommended** |
