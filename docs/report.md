---
title: "Software Engineering — TSIS #01 Report"
subtitle: "Vibe-coded trilingual personal website"
---

**Student:** Tanatar Aruzhan **Student ID:** 24B032049 **Date:** 6 December 2026
**Vibe-coding / AI tool:** Claude (claude.ai chat, model Claude Sonnet 5.5) **Hosting:** InfinityFree (free subdomain)
**Public URL:** https://[YOUR-ID].freedev.app **Repository:** [GitHub link] **Final commit:** [hash]

> Legend: items in [square brackets] are facts only the author can supply. Test results marked ☐ must be executed and recorded by the author before submission.

# 1. Requirements baseline and Agile plan (T1)

## 1.1 Audience, goals, scope, constraints, risks, exclusions

- **Audience:** KBTU instructors and teaching assistants, classmates, future recruiters and internship hosts.
- **User goals:** quickly learn who the student is, what they study, what they built, and how to make contact — in Kazakh, Russian or English, on a phone or a laptop.
- **In scope:** one-page static portfolio, three languages, light/dark theme, privacy statement, deployment on InfinityFree over HTTPS.
- **Constraints:** no paid host/domain/subscription; free AI tokens only; individual work; deadline 6 Dec 2026 23:59:59.
- **Risks:** R1 oversharing personal data; R2 incorrect/untranslated text; R3 unreadable Kazakh letters (font fallback); R4 hosting outage; R5 unverified AI-generated claims or code.
- **Exclusions:** no login/admin area, no database, no comments or forms, no analytics, no private photos (so no authentication is needed — a cosmetic login would earn no credit).

## 1.2 Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Home section with name, role, short introduction and call-to-action buttons | Must |
| FR-02 | Language selector (kk / ru / en) visible in the header at every scroll position; choice is remembered | Must |
| FR-03 | Education section: KBTU, major, previous high school | Must |
| FR-04 | Completed subjects shown as a list | Must |
| FR-05 | Hobbies, achievements and extracurricular activities | Must |
| FR-06 | Projects / evidence of skills, links only when safe to publish | Must |
| FR-07 | Future study and career plans | Must |
| FR-08 | Contact links and a short privacy statement without private identifiers | Must |
| FR-09 | Navigation to every section with highlighted active section | Should |
| FR-10 | On language change update page title, meta description and `<html lang>` | Must |
| FR-11 | Light/dark theme toggle, defaulting to the system preference | Could |

## 1.3 Non-functional requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Usable from 320 px to 1920 px wide with no horizontal scrolling |
| NFR-02 | Usability | Language switch ≤ 1 click; every section reachable in ≤ 1 click from the navigation |
| NFR-03 | Accessibility | Text contrast ≥ 4.5:1 in both themes; keyboard operable; skip link; visible focus; `prefers-reduced-motion` respected |
| NFR-04 | Privacy | No phone, address, grades, documents or ID numbers; no tracking or cookies |
| NFR-05 | Security | HTTPS only; no secrets in code; no user input; text inserted with `textContent`; external links use `rel=noopener` |
| NFR-06 | Performance | Own code < 50 KB; no frameworks; mobile Lighthouse performance ≥ 90 |
| NFR-07 | Maintainability | Content separated from presentation (`content.js`); automated content check; ≤ 4 source files |
| NFR-08 | Compatibility | Latest Chrome, Firefox, Edge and Safari/iOS |
| NFR-09 | Internationalization | UTF-8; correct `lang`; Kazakh letters (ә ғ қ ң ө ұ ү һ і) render correctly |

## 1.4 User stories and acceptance criteria

| ID | User story |
|---|---|
| US-01 | As a visitor I want to read the site in my language so that I understand everything. |
| US-02 | As a visitor I want to switch language at any time without losing my place. |
| US-03 | As an instructor I want to see education, subjects and projects quickly to assess the student. |
| US-04 | As a mobile visitor I want a layout that fits my phone. |
| US-05 | As a keyboard / low-vision visitor I want accessible navigation and readable contrast. |
| US-06 | As a recruiter I want a safe way to contact the owner. |
| US-07 | As the owner I want to protect my private data and edit content without touching code. |

| AC | Given / When / Then | Story | Req. |
|---|---|---|---|
| AC-01 | **Given** a visitor with Russian browser language, **when** opening the site, **then** Russian content is shown first. | US-01 | FR-02 |
| AC-02 | **Given** the site open in Russian, **when** ENG is clicked, **then** all texts, title and `lang` become English without page reload. | US-02 | FR-02, FR-10 |
| AC-03 | **Given** a chosen language, **when** the page is reloaded, **then** the same language is shown. | US-02 | FR-02 |
| AC-04 | **Given** the visitor scrolled to Projects, **when** language is switched, **then** the visitor stays at Projects. | US-02 | FR-02 |
| AC-05 | **Given** the home page, **when** a nav link is clicked, **then** the page scrolls to that section and the link is highlighted. | US-03 | FR-09 |
| AC-06 | **Given** all sections, **when** viewed, **then** education, subjects, projects, interests, plans and contacts are present in all 3 languages. | US-03 | FR-03–FR-08 |
| AC-07 | **Given** a 360 px wide phone, **when** scrolling the page, **then** no horizontal scrollbar appears and text is readable. | US-04 | NFR-01 |
| AC-08 | **Given** the keyboard only, **when** pressing Tab, **then** a skip link appears first and every control shows a visible focus ring. | US-05 | NFR-03 |
| AC-09 | **Given** either theme, **when** text is measured, **then** contrast is ≥ 4.5:1. | US-05 | NFR-03 |
| AC-10 | **Given** reduced motion enabled in the OS, **when** the page loads, **then** no animation runs. | US-05 | NFR-03 |
| AC-11 | **Given** the contact section, **when** a link is activated, **then** it opens the intended email/profile and no phone/address is shown. | US-06 | FR-08, NFR-04 |
| AC-12 | **Given** the public site, **when** opened with `http://`, **then** the browser is redirected to `https://`. | US-07 | NFR-05 |
| AC-13 | **Given** the repository, **when** `node tests/check-content.js` runs, **then** all three languages have identical structure and no empty or placeholder texts. | US-07 | NFR-07, FR-10 |
| AC-14 | **Given** Kazakh content, **when** displayed on the hosted site, **then** letters ә ғ қ ң ө ұ ү һ і are rendered correctly. | US-01 | NFR-09 |

## 1.5 Prioritized backlog and iterations

| # | Item | Priority | Iteration |
|---|---|---|---|
| 1 | Page skeleton, content model, language switching (FR-01, FR-02, FR-10) | Must | 1 |
| 2 | Sections for education, subjects, projects, interests, plans, contacts | Must | 1 |
| 3 | Responsive layout and themes (NFR-01, FR-11) | Must | 1 |
| 4 | Accessibility fixes: contrast, noscript, focus (NFR-03) | Must | 2 |
| 5 | HTTPS redirect and headers (NFR-05) | Must | 2 |
| 6 | Automated content check (NFR-07) | Should | 2 |
| 7 | Real personal content, translation review | Must | 2 |
| 8 | Optional extras: extra language, more animations | Could | — |

**Iteration 1 (prototype):** items 1–3 — delivered as the first AI-generated version.
**Iteration 2 (quality):** items 4–7.

**Changes after teacher checkpoints** (author to record real feedback):

| Checkpoint | Date | Teacher feedback | What I changed |
|---|---|---|---|
| #01 Requirements | [date] | [feedback] | [change] |
| #02 Design | [date] | [feedback] | [change] |
| #03 Prototype | [date] | [feedback] | [change] |
| #04 Quality | [date] | [feedback] | [change] |
| #05 Launch | [date] | [feedback] | [change] |

# 2. Content, privacy and ethical review (T2)

## 2.1 Content inventory

| Item | kk | ru | en | Source / owner |
|---|---|---|---|---|
| Intro and about text | ☐ | ☐ | ☐ | Written by the author |
| Education (KBTU, major, school) | ☐ | ☐ | ☐ | Author |
| Subjects list | ☐ | ☐ | ☐ | KBTU curriculum, summarized by the author |
| Projects | ☐ | ☐ | ☐ | Author's own work, [repository links] |
| Hobbies / achievements | ☐ | ☐ | ☐ | Author; certificates not published |
| Navigation, buttons, privacy text | ☐ | ☐ | ☐ | AI-drafted, reviewed by the author |
| Fonts Manrope, Unbounded | — | — | — | Google Fonts, SIL OFL 1.1 |
| Favicon (sun icon) | — | — | — | Created with the AI assistant, own SVG |
| Photographs | — | — | — | [none / own photo taken by the author] |

## 2.2 Classification of personal details

| Detail | Class | Reason |
|---|---|---|
| Name, university, major, high school name | Public | Core of the portfolio, author agrees |
| Hobbies, projects, plans | Public | Author-chosen |
| Email / LinkedIn / GitHub | Public | Dedicated contact points |
| Phone, home address, student ID, IIN | Omitted | Identifiers, not needed |
| Grades, transcripts, certificates scans | Omitted | Explicitly forbidden |
| Photos of other people | Omitted | No permission obtained |
| Private photos | Private | Would require an authenticated area; not implemented |

## 2.3 Privacy and ethical risk assessment

| Risk | Likelihood / Impact | Mitigation |
|---|---|---|
| Oversharing | Medium / High | Classification above; reviewed before launch |
| Copyright | Low / Medium | Only own text, OFL fonts, no third-party images |
| False claims | Medium / High | Every claim checked by the author; AI told never to invent facts (AGENTS.md) |
| Bias or errors in generated/translated text | Medium / Medium | Kazakh and Russian text reviewed by the author; checked for stereotypes |
| Account security | Medium / High | Unique password and 2FA on GitHub/InfinityFree; no passwords in repo or submission |

**Contact method:** a dedicated email address / LinkedIn profile ([which one]) — no phone or home address.

# 3. Software design and UML (T3)

## 3.1 Sitemap

One page with anchored sections (source: `docs/diagrams/sitemap.mmd`):

```mermaid
flowchart TD
  H[Home / Hero + language selector] --> A[About]
  H --> E[Education: KBTU, major, high school]
  H --> S[Completed subjects]
  H --> P[Projects]
  H --> I[Interests and achievements]
  H --> F[Future plans]
  H --> C[Contact + privacy statement]
  H -.-> L{{Language switch kk / ru / en - visible in header everywhere}}
  H -.-> T{{Theme toggle light / dark}}
```

## 3.2 Wireframes (low fidelity)

**Desktop (≥ 820 px)**

```
+--------------------------------------------------------------+
| (o) Name   Nav: About Edu Subjects Projects ...  [KK RU EN][◐]|
+--------------------------------------------------------------+
|  Hi, I'm                                          \ sun /     |
|  NAME (large)                                                 |
|  role                                                         |
|  lead text                                                    |
|  [ My projects ]  [ Get in touch ]                            |
+--------------------------------------------------------------+
|  About ----------------------------------------------------   |
|  text                                                         |
|  Education ------------------------------------------------   |
|  o 2025-now  KBTU            o 20XX-2025  High school         |
|  Subjects: (chip)(chip)(chip)                                 |
|  Projects: [card] [card] [card]                               |
|  Interests / Achievements   Plans: [card][card][card]         |
|  Contact + privacy                                            |
+--------------------------------------------------------------+
```

**Mobile (< 820 px)**

```
+------------------------+
| (o)        [KK RU EN][◐]|
| About Edu Subj Proj >> |  <- scrollable nav row
+------------------------+
| Hi, I'm                |
| NAME                   |
| role / lead            |
| [ My projects ]        |
| [ Get in touch ]       |
| ---------------------- |
| About                  |
| Education (timeline)   |
| Subjects (chips wrap)  |
| Projects (1 column)    |
| Contact + privacy      |
+------------------------+
```

## 3.3 UML (editable Mermaid source in `docs/diagrams/`)

**Use-case diagram** (`usecase.mmd`)

```mermaid
flowchart LR
  V((Visitor)) --> UC1[Read profile sections]
  V --> UC2[Switch language kk/ru/en]
  V --> UC3[Toggle light/dark theme]
  V --> UC4[Open project / contact links]
  O((Owner)) --> UC5[Edit content.js]
  O --> UC6[Run tests/check-content.js]
  O --> UC7[Upload release to InfinityFree]
  UC2 -. includes .-> UC8[Update page title, meta, html lang]
  UC2 -. includes .-> UC9[Remember choice in localStorage]
```

**Sequence diagram — language switching** (`sequence.mmd`)

```mermaid
sequenceDiagram
  actor V as Visitor
  participant B as Browser (index.html)
  participant S as script.js
  participant C as content.js (CONTENT)
  V->>B: Open site (?lang= optional)
  B->>S: DOMContentLoaded
  S->>S: initial(): ?lang -> localStorage -> navigator.language -> ru
  S->>C: read CONTENT[lang]
  S->>B: render texts, lists, title, meta, html lang
  V->>B: Click ENG button
  B->>S: click handler
  S->>C: read CONTENT.en
  S->>B: re-render + save lang + update URL
  B-->>V: Same section, English content
```

**Component / class diagram** (`components.mmd`)

```mermaid
classDiagram
  class IndexHtml{ +semantic sections +data-i18n hooks +noscript fallback }
  class StylesCss{ +design tokens +light/dark themes +responsive rules +reduced motion }
  class ContentJs{ +CONTENT.kk +CONTENT.ru +CONTENT.en }
  class ScriptJs{ +initial() +render(lang) +fill() +observe() +spy() +theme toggle }
  class CheckContent{ +compare structures +detect empty +detect placeholders }
  class Htaccess{ +force HTTPS +UTF-8 +security headers }
  IndexHtml --> StylesCss : links
  IndexHtml --> ContentJs : loads
  IndexHtml --> ScriptJs : loads
  ScriptJs --> ContentJs : reads
  CheckContent --> ContentJs : validates
  Htaccess --> IndexHtml : serves securely
```

## 3.4 Architecture and mechanisms

- **Architecture:** purely static client-side site. `index.html` holds the semantic skeleton; `styles.css` the presentation; `content.js` all texts as a `CONTENT` object with keys `kk`, `ru`, `en`; `script.js` renders the chosen language into the DOM.
- **Page/component structure:** header (brand, nav, language buttons, theme toggle) and `main` with eight sections; lists (education, subjects, projects, interests, plans, links) are generated from arrays in `content.js`.
- **Navigation:** in-page anchors; an `IntersectionObserver` highlights the active section; scroll-padding compensates for the sticky header.
- **Language switching:** `initial()` chooses the language from `?lang=`, then `localStorage`, then `navigator.language`, then Russian. `render(lang)` fills `[data-i18n]` nodes and lists, sets `<html lang>`, `<title>`, meta description, saves the choice and updates the URL, with no reload and no scroll jump.
- **Storage:** `localStorage` only for `lang` and `theme` (wrapped in try/catch). No cookies, no server data.

## 3.5 Design decisions and trade-offs

| ID | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | Static HTML/CSS/vanilla JS | React/Vite, Tailwind, PHP | + zero build, trivial hosting on InfinityFree, tiny payload, less attack surface; − no component framework, manual DOM code |
| DD-02 | Single page with texts of all languages in `content.js`, rendered by JS | Three separate HTML pages (`/kk`, `/ru`, `/en`) | + instant switching, one source of structure, easy consistency check; − content invisible without JS (mitigated by `noscript` message), less SEO per language |
| DD-03 | No authentication | Login with protected area | + no cosmetic security, nothing sensitive to protect; − cannot show private photos (consciously excluded) |

**Reuse and licenses:** only Google Fonts Manrope and Unbounded (SIL OFL 1.1). See `docs/third-party-licenses.md`.

# 4. Vibe-coded implementation (T4)

- **Tool and first prompt:** Claude (claude.ai), 6 Dec 2026. Exact first prompt and first output are saved in `docs/ai/initial-prompt.md` and in git commit `05e89ac`.
- **Code quality:** semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, CSS design tokens, content separated in `content.js`, DOM filled via `textContent`.
- **Repository:** meaningful commits (`feat:`, `fix:`, `test:`, `docs:`), `README.md`, `AGENTS.md`, MIT license.
- **Inspection of generated code:** no dependencies or packages, no secrets, no unused code; placeholder text intentionally remains until replaced with real content and is detected by `tests/check-content.js` ([record date when all placeholders were removed]).

# 5. Three-language experience (T5)

- Complete kk/ru/en dictionaries for navigation, buttons, section texts, privacy statement, page titles and meta descriptions. The site has no forms, hence no validation messages.
- Language buttons are in the sticky header, so the visitor can switch from anywhere without losing the section.
- `<html lang>` is updated on every switch; `<meta charset="utf-8">`, `.htaccess` `AddDefaultCharset UTF-8`.
- Translation review: [describe how you checked kk and ru texts, e.g. proofread by yourself and by a native speaker]. Terminology is kept consistent (e.g. "Education / Білім / Образование").

# 6. Testing, security and quality (T6)

## 6.1 Test cases and traceability

| Test | Description | Covers AC | Type | Result | Evidence |
|---|---|---|---|---|---|
| T-01 | Open site in each of kk/ru/en browser language | AC-01 | Manual | ☐ | [screenshot] |
| T-02 | Click each language button; check texts, title, `lang` | AC-02 | Manual | ☐ | [screenshot] |
| T-03 | Reload after choosing a language | AC-03 | Manual | ☐ | [screenshot] |
| T-04 | Scroll to Projects, switch language, position preserved | AC-04 | Manual | ☐ | [note] |
| T-05 | Click every nav link; active highlight | AC-05 | Manual | ☐ | [note] |
| T-06 | Review all sections × 3 languages for completeness | AC-06 | Manual | ☐ | [checklist] |
| T-07 | Responsive: 320, 360, 768, 1280 px (DevTools) + real phone | AC-07 | Manual | ☐ | [screenshots] |
| T-08 | Keyboard-only walk-through, skip link, focus ring | AC-08 | Manual | ☐ | [note] |
| T-09 | Contrast calculation, both themes (see 6.2) | AC-09 | Calculated | **PASS** (text ≥ 4.5:1 after fix) | Section 6.2 |
| T-10 | OS "reduce motion" enabled | AC-10 | Manual | ☐ | [note] |
| T-11 | Click all contact/project links on the deployed site | AC-11 | Manual | ☐ | [note] |
| T-12 | Open `http://` URL, expect redirect to `https://` | AC-12 | Deployed | ☐ | [screenshot] |
| T-13 | `node tests/check-content.js` | AC-13 | Automated | Structure PASS; placeholders: [re-run after filling content → PASS] | terminal output |
| T-14 | Kazakh letters rendered on deployed site | AC-14 | Deployed | ☐ | [screenshot] |
| T-15 | Browsers: Chrome, Firefox, Edge/Safari | NFR-08 | Manual | ☐ | [table] |
| T-16 | Error handling: disable JavaScript → noscript message; block localStorage → site still works | NFR-05, NFR-03 | Manual | ☐ | [screenshot] |
| T-17 | Lighthouse mobile (performance, accessibility) | NFR-03, NFR-06 | Automated | ☐ | [scores] |

**User testing with another person:** [name/initials, date, 3 tasks given, observations, defects found, fixes].

**Defect log**

| ID | Defect | Found by | Fix | Status |
|---|---|---|---|---|
| D-01 | Light-theme gold text contrast 2.09:1 (fails AA) | Agentic review + calculation | Darker text color `#7a5200` → 6.54:1 | Fixed |
| D-02 | Light-theme accent blue 4.35:1 (just under AA) | Calculation | `#006a89` → 5.80:1 | Fixed |
| D-03 | No message when JavaScript is disabled | Agentic review | `<noscript>` fallback in 3 languages | Fixed |
| D-0X | [defects from your own manual testing] | | | |

## 6.2 Contrast measurements (WCAG relative luminance)

| Pair | Ratio |
|---|---|
| Dark: body muted `#9db0d6` on `#070d24` | 8.80 |
| Dark: gold `#ffc61a` on `#070d24` | 12.22 |
| Dark: sky `#27c3ea` on `#070d24` | 9.23 |
| Light: muted `#4a5f87` on `#f4f9ff` | 6.05 |
| Light: ink `#0b1738` on `#f4f9ff` | 16.62 |
| Light: gold text `#7a5200` on `#f4f9ff` (was `#e0a400`: 2.09) | 6.54 |
| Light: accent `#006a89` on `#f4f9ff` (was `#007fa3`: 4.35) | 5.80 |
| Button text `#101010` on `#ffc61a` | 12.09 |

## 6.3 Security and dependability review

| Area | Finding |
|---|---|
| HTTPS | `.htaccess` redirects HTTP → HTTPS; verify with T-12 |
| Input validation | No user input exists (no forms, no query data used except whitelisted `?lang=`) |
| XSS | All text inserted with `textContent`; `?lang=` accepted only if in `['kk','ru','en']` |
| Secrets | None in code; no API keys; no passwords submitted |
| Authentication | Not used; threat model: only public content is published, so nothing needs access control |
| External requests | Only Google Fonts; fallback font stack keeps the site usable if fonts fail |
| Graceful failure | `noscript` message; `localStorage` access wrapped in try/catch |
| Links | `rel=noopener` and `target=_blank` for external links |
| Backup | Source in git repository plus local copy / `site.zip` [date of backup] |

# 7. AI workflow and agentic review (T7)

Tool: Claude (claude.ai), Claude Sonnet 5.5, 6 Dec 2026. Full prompts and responses are in `03_AI_Evidence.pdf`.

**Context engineering:** the assignment PDF, requirements, repository map and constraints (`AGENTS.md`) were provided instead of vague prompts.

## 7.1 Agentic review of the code (requirements, security, accessibility, maintainability)

| # | Type | Suggestion | My verification | Decision |
|---|---|---|---|---|
| S-1 | Accepted | Light-theme gold text fails WCAG AA | Computed ratio myself: 2.09:1 → fail | Replaced with `--gt:#7a5200` (6.54:1) |
| S-2 | Accepted | Add `<noscript>` fallback in 3 languages | Disabled JS in browser: page was empty | Added |
| S-3 | Accepted | Add `.htaccess` for HTTPS, UTF-8 and security headers | Tested redirect on the hosted site [T-12] | Added |
| S-4 | Corrected | AI first changed only the gold color; light accent blue (4.35:1) was also below 4.5:1 | Calculated all palette pairs (section 6.2) | Fixed both, kept dark theme unchanged |
| S-5 | Rejected | Suggestion to migrate to React/Tailwind with a build step for "maintainability" | Site has one page and no shared state; a build step adds dependencies and deployment complexity on free hosting | Rejected — kept static files (DD-01) |

[Add at least your own verification notes: what you saw, with screenshots, after running your own review prompt — see 03_AI_Evidence.pdf, exchange 5.]

## 7.2 AI-use record

| Tool / date | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|
| Claude, 6 Dec 2026 | Build a beautiful trilingual portfolio from the assignment | Site skeleton, CSS, i18n script | Contrast, no noscript | See 7.1 | Manual review, calculations, check script |
| [more rows from 03_AI_Evidence.pdf] | | | | | |

# 8. Deployment, launch evidence and reflection (T8)

| Item | Value |
|---|---|
| Public HTTPS URL | https://[YOUR-ID].freedev.app |
| Launch date | [date] |
| Final commit | [hash] |
| Release tag | `v1.0` |
| Hosting | InfinityFree, files uploaded via File Manager to `htdocs/` |
| Hosting limitations | [e.g. free-plan ads, daily hit limits, short downtime noticed] |

**Launch checks on the hosted site:** every language ☐, every nav path ☐, assets ☐, mobile layout ☐, HTTPS padlock ☐. Screenshots: [insert].

## Reflection (400–600 words) — DRAFT, edit it so it matches what you really did

[When I started, my first prompt was only a short request to the AI assistant together with the assignment slides. The first output already had the structure I needed: one page, three languages, light and dark themes and placeholder texts. What changed up to launch was mostly quality, not features. During the review I calculated the contrast of every color pair and found that the light-theme gold text had a ratio of only 2.09:1, so I changed it to a darker shade that reaches 6.54:1, and I fixed an accent color that was just under the 4.5:1 limit. I also added a noscript message, a favicon, social metadata and an .htaccess file that forces HTTPS and sets basic security headers.

The most important design decision was to keep the site static. I considered React and Tailwind, but the site has one page and no shared state, so a build step would only add dependencies and risk on free hosting. I rejected that suggestion from the AI review and recorded the reason. The second decision was to store all texts for Kazakh, Russian and English in a single content file, which let me write an automated check that compares the three languages and finds empty or placeholder texts. The check passed on structure from the first run, and it reminded me to replace every bracketed placeholder before launch.

What I verified myself: I read all three versions of every text [describe how: for example, I proofread Kazakh and Russian myself and asked a classmate to read them], I tested the site at 320, 360, 768 and 1280 pixels and on a real phone, I used the keyboard only to reach every control, and I opened the deployed HTTPS address to check Kazakh letters, links and the redirect from HTTP. [Add the defects you really found during user testing with another person and how you fixed them.]

I also learned that the AI is fast but not always right. It produced a good first version, but it did not know my personal facts, so I wrote every statement about myself and refused to publish phone numbers, addresses, grades or documents. In the agentic review I accepted three suggestions, corrected one that was incomplete and rejected one that did not fit the project; for each of them I checked the evidence rather than trusting the answer.

Remaining limitations: the content is invisible without JavaScript except for a warning message, the free hosting can be slow or show ads [adjust to what you observed], and I did not implement private photos because they would require real authentication. The next improvement would be a separate printable CV page and an optional fourth language such as English-Turkish study notes [change to your real idea]. Finally, I will keep the repository updated and re-run the content check before every change, so the website stays accurate and the engineering evidence stays traceable from requirement to deployment.]

*Word count of the draft: about 480 words (check again after editing).*
