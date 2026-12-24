# D I S C R E E T · Finalized Brand Identity & Visual System

**Version:** 2.0 (Locked Baseline)
**Scope:** Local in Karachi · Online across all of Pakistan
**Credits:** Design by Afshan Sohrab · Logo by Afshan Sohrab & Noorie

---

## 01 · Strategic Evolution
- **What we retire:** Excessive shapes, cluttered tables, unreadable polarity-inverted buttons, transparent bleeding headers, `Special Elite`, `Pinyon Script`, `Cormorant Garamond`, `Discreet-Brand-Kit.pdf` (v1.0), and noisy corporate filler.
- **What we establish:** A simplified, minimalist, vintage-modern dichotomy organized like a calm **library directory / file system**.
- **Signature polarity:**
  - **Sun (`yang` / Light / Vintage Paper):** `#F4F1EA` ground, `#1A1918` ink, `#DDD6C8` hairlines, `IBM Plex Serif` + `IBM Plex Sans`, `9999px` pill buttons, `18px 22px 20px 16px` organic cards, dashed sketched Yin/Yang emblem. Carries the symbol of **Fire** (clarity, action).
  - **Moon (`yin` / Dark / Modern Obsidian):** `#09090B` ground, `#E4E4E7` ink, `#27272A` hairlines, `Bebas Neue` + `IBM Plex Sans`, strict `0px` sharp squares, flat `1px` rules, crisp geometric Yin/Yang emblem. Carries the symbol of **Water** with a subtle scoped glitch animation.
  - **Gray:** Holds synthesis and competes directly against false flags, hollow promises, and deceptive disclaimers.

---

## 02 · Official Logo Suite & Integrity Rules
Official background-matched lockups (stored in `public/brand/`):
1. **Light Surface Lockup (Fire / Paper):** `public/brand/discreet-mark-light.jpg` (halftone clasped hands inside a crisp black circular ring, bold condensed `DISCREET` wordmark beneath, signed by Afshan).
2. **Dark Surface Lockup (Water / Ink):** `public/brand/discreet-mark-dark.jpg` (monochrome halftone clasped hands inside a crisp white circular ring, white `DISCREET` wordmark beneath, signed by Afshan).
3. **Accent Surface Lockup:** High-contrast mark reserved for emphasis plates.

**Clearance, Scale & Don'ts:**
- Maintain generous clear space around all four sides of the emblem.
- Do not render below `24px` digital or `8mm` print.
- Do not place black-on-black or white-on-white; respect polarity contrast.
- Do not clip, stretch, rotate arbitrarily, or add unapproved drop shadows.
- On formal blank/stationery document templates, omit the logo mark, gray eyebrow lip, and background blob so documents stay clean and print-ready.

---

## 03 · Finalized Typography
- **Display / Headings:** `Bebas Neue` (uppercase, tight leading, architectural scale)
- **Editorial / Serif Body:** `IBM Plex Serif` (calm reading rhythm, vintage print anchor, weights `400/500/600/700` + italics)
- **UI / Navigation / Sans:** `IBM Plex Sans` (crisp file-system clarity, modern anchor, weights `400/500/600/700` + italics)

---

## 04 · Color System & Contrast Governance
Primary monochrome foundation paired with **restrained high-signal accents** used only to make a point:

| Token | Role | Contrast Rule |
| :--- | :--- | :--- |
| Sun Paper `#F4F1EA` / Ink `#1A1918` | Primary Light (Fire / Vintage Paper) | AAA contrast pair |
| Moon Obsidian `#09090B` / Ink `#E4E4E7` | Primary Dark (Water / Obsidian) | AAA contrast pair |
| Bright Red `#E11D48` | Refusals, negative iterations, critical alerts | AA on White / Dark check |
| Neon Yellow `#FACC15` | High-signal callouts & key highlights | **Dark text only** (`#09090B` on Yellow) |
| Emerald Green `#10B981` | Verified proof, approved rooms, completed steps | Fill / badge or dark text |
| Cyan / Teal `#06B6D4` / `#0D9488` | Links, systems, online Pakistan layer | AA check before small text |

---

## 05 · Digital & Navigation Architecture
- **Header & Footer:** Opaque, spacious, structured like a library directory / file system.
- **Motion:** Yin/Yang emblem animates **only on theme toggle** (not on scroll) and respects `prefers-reduced-motion`. Subtle glitch animation applies exclusively to Moon Mode (Water) decorative chrome without compromising legibility.
- **Audio:** Opt-in ambient sound toggle (`Volume2` / `VolumeX`, persisted as `discreet-sound` in `localStorage` inside `try/catch`), streaming lazily from `/api/audio`.
- **Dual Framing:** Every page states both **what D I S C R E E T is** and **what it is not**.

---

## 06 · Interactive States & Semantic Alerts
- **Default:** Clean hairline border, crisp monochrome contrast.
- **Hover / Active:** Instant polarity inversion (`Fire` / `Water`).
- **Focus:** Solid `2px` high-contrast focus ring.
- **Alerts:** Emerald (Approved / Saved), Neon Yellow + Black ink (Tentative / Pending), Bright Red (Refused / Error).
