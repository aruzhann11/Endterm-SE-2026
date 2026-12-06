# Personal website — KBTU Software Engineering, TSIS #01

Trilingual (Қазақша / Русский / English) personal portfolio of a KBTU student, built through a documented vibe-coding workflow.

- **Live site:** https://[YOUR-ID].freedev.app  <!-- fill in -->
- **Stack:** static HTML + CSS + vanilla JavaScript, no framework, no build step, no backend.
- **Hosting:** InfinityFree (free hosting + free subdomain), HTTPS.

## Structure
| File | Role |
|---|---|
| `index.html` | Semantic page skeleton with `data-i18n` hooks |
| `styles.css` | Design tokens, light/dark themes, responsive layout |
| `content.js` | **All text in kk / ru / en** — edit content here only |
| `script.js` | Language switching, rendering, theme toggle, scroll effects |
| `.htaccess` | HTTPS redirect, UTF-8, security headers |
| `tests/check-content.js` | Automated check: equal structure in 3 languages, no empty text, leftover placeholders |
| `docs/` | Diagrams (Mermaid), AI notes, license list, report source |

## Commands
```bash
node tests/check-content.js     # content quality gate (run before every release)
python3 -m http.server 8000     # local preview at http://localhost:8000
```
Deploy: upload the files above (not `docs/`, `tests/`) into `htdocs/` via the InfinityFree File Manager.

## Acceptance criteria
See `docs/report.md` (AC-01 … AC-14) and the traceability table (AC → test → result).

## Privacy
No phone, address, grades, documents or visitor tracking. See the privacy statement on the site.

## License
MIT — see `LICENSE`; fonts: SIL OFL (`docs/third-party-licenses.md`).
