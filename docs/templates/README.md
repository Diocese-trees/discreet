# D I S C R E E T - Document Templates

Lightweight, readable HTML/CSS templates for PDFs, letters, audits, and policies.

## Philosophy
- **Readable first:** Uses modern sans-serif body fonts (`IBM Plex Sans` / `Inter` / `system-ui`) so long documents stay effortless to scan.
- **Brand Kit v2.0 accents:** Keeps `Bebas Neue` display headers, the official clasped-hands mark, pill badges (`.pill`), and clean organic/sharp plates (`.plate-organic` / `.plate`).
- **Relaxed rules:** Documents do not need to strictly mirror the website's full dark/light polarity or heavy hairline grid.

## Available Templates
| File | Use Case |
| :--- | :--- |
| `template.css` | Shared typography, spacing, header, footer, and special shapes |
| `executive-report.html` | Concise status and milestone reports |
| `audit-report.html` | Side-by-side desktop/mobile screenshot audits with fix rationale |
| `letter.html` | Official letters, memos, and thank-you notes |
| `policy-doc.html` | Governance, privacy, terms, omissions, and council policies |

## How to Export to PDF
Open any filled template in Chrome and print to PDF (`A4 portrait`, margins handled by `@page`), or run headless Chrome with `--print-to-pdf`.
