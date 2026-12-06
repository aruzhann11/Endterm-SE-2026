# Prompt pack — paste these into Claude (attach the 4 site files + docs/report.md each time)

Copy each AI answer into 03_AI_Evidence.pdf (Prompt + Complete response + your Evaluation).

**3 — Testing**
"Context: this is my static trilingual portfolio (files attached). Requirements are AC-01…AC-14 in report.md. Act as a QA engineer: list any acceptance criteria that lack a test, propose concrete manual steps and expected results for responsive, keyboard and language-switch tests, and tell me which checks I can automate with Node or Lighthouse."

**4 — Debugging** (use a REAL problem you saw; otherwise use this)
"On iPhone Safari / in a private window where localStorage is blocked, how does my script.js behave? Walk through the code, tell me if anything can throw an error or break the language switch, and give a minimal fix with an explanation."

**5 — Agentic review**
"Review these files against: (1) requirements FR/NFR in report.md, (2) security (XSS, external links, headers), (3) accessibility (WCAG 2.2 AA), (4) maintainability. For each finding give severity, file and line, evidence, and a fix. Do not invent issues; say 'no finding' where code is fine."
→ Then verify every finding yourself, record 3 accepted, 1 corrected, 1 rejected in report §7.1.

**6 — Refactoring**
"Refactor script.js for readability without changing behavior: reduce duplication in the render functions, add short comments, keep vanilla JS. Show the diff and explain what could break; I will run tests/check-content.js and manual language-switch tests afterwards."
