# AGENTS.md — instructions for AI coding assistants

## Scope
Static trilingual personal website (kk, ru, en). Audience: KBTU instructors, peers, recruiters. Do **not** add a backend, login, analytics, or packages unless the owner asks.

## Repository map
- `content.js` — the only place for user-facing text. Keep identical keys/array lengths in `kk`, `ru`, `en`.
- `script.js` — render logic. Insert text with `textContent`, never `innerHTML`.
- `styles.css` — tokens in `:root`; light theme via `[data-theme=light]`.
- `index.html` — semantic landmarks, one `<h1>`, `data-i18n` attributes.

## Commands
- `node tests/check-content.js` must pass before any commit.
- Preview: `python3 -m http.server 8000`.

## Conventions
- Vanilla JS/CSS only, no build tools. UTF-8, `<html lang>` always updated on language change.
- Text contrast ≥ 4.5:1 in both themes; keyboard focus visible; respect `prefers-reduced-motion`.
- Never invent facts about the owner. Unknown data stays as `[placeholder]` until the owner supplies it.
- Never publish phone, address, grades, ID numbers or documents.
- Small commits with meaningful messages (`feat:`, `fix:`, `docs:`, `test:`).

## Acceptance criteria (summary)
Site opens over HTTPS; all three languages complete; no horizontal scroll at 320 px; all links work; check script passes; no `[placeholder]` left at launch.
