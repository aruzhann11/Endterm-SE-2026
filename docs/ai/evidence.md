---
title: "AI Evidence — TSIS #01"
subtitle: "Prompts, complete responses and evaluation"
---

**Tool:** Claude (claude.ai), model Claude Sonnet 5.5 · **Student:** [Surname Name] · **Date:** 6 Dec 2026

> Exchange 1 below is complete and verbatim. For exchanges 2–6, paste the **exact prompt** and the **complete response** from your own chat (use the prompts suggested in `Prompt_Pack.md`), then fill in the evaluation. Do not submit this file while any [bracket] remains.

# Exchange 1 — Planning (requirements → first implementation)

**Prompt (exact, with the assignment PDF attached):**

> что нужно сделать сделай прям на 100 проц очень красивым дизайном итд инфу  я сама напишу

**Complete response:**

Сайт готов, он лежит в архиве `site.zip`. Дедлайн сегодня в 23:59:59, так что ниже сначала коротко, что требует задание, потом что я сделала.

**Что нужно по заданию.** Нужен персональный сайт на трёх языках (казахский, русский, английский) для десктопа и мобильных, сделанный через vibe-coding и опубликованный на бесплатном хостинге InfinityFree. Главная часть оценки — доказательства инженерного процесса, а не только сам сайт.

Восемь заданий: (1) требования: минимум 8 FR и 6 NFR, 6 user stories с Given/When/Then, бэклог и 2 итерации; (2) контент и этика: инвентарь контента, что публично, а что приватно, оценка рисков, безопасный способ связи; (3) дизайн: карта сайта, вайрфреймы, 2 UML-диаграммы в PlantUML или Mermaid, 2 дизайн-решения с компромиссами; (4) реализация: первый промпт и первый результат сохранить, репозиторий с README.md и AGENTS.md, убрать лишнее; (5) три языка: полный перевод, переключатель на каждой странице, правильный `lang` и UTF-8; (6) тесты: таблица трассировки, минимум 12 тестов, проверка с другим человеком, безопасность; (7) AI-процесс: минимум 6 осмысленных диалогов с ИИ, агентное ревью (3 принятых совета, 1 исправленный, 1 отклонённый); (8) запуск: HTTPS-адрес на InfinityFree, тег релиза, рефлексия на 400–600 слов.

Сдать нужно четыре файла: `01_Report.pdf`, `02` (ссылка на репозиторий), `03_AI_Evidence.pdf` и `04_Demo.txt`. Отправлять на kibo.kz.contact.01@gmail.com с темой «Software Engineering - TSIS #01 - Фамилия Имя». Нельзя писать на почту преподавателя, даже в копию.

**Что я сделала.** Сайт состоит из четырёх файлов: `index.html`, `styles.css`, `script.js` и `content.js`. Дизайн: тёмная и светлая темы, акценты неба и золотого солнца (цвета флага Казахстана), медленно вращающееся солнце на фоне, полупрозрачные карточки. Языки: переключатель ҚАЗ / РУС / ENG в шапке; меняются тексты, `<title>`, описание и `lang`, выбор запоминается. Есть все обязательные разделы. Доступность: ссылка «перейти к содержимому», заметный фокус, учтён `prefers-reduced-motion`, адаптивная вёрстка. Вся информация лежит только в `content.js` с заглушками в `[скобках]` на трёх языках.

**Evaluation:** [Your evaluation — e.g. Output used: the site skeleton, CSS and i18n script. Problems found: light-theme contrast (2.09:1), no noscript fallback. Changes made: see report §7.1. Verification: own contrast calculation, manual browser tests, content check script.]

# Exchange 2 — Implementation (turn the draft into a submission-ready package)

**Prompt (exact):**

> все что нужно сделай чтобы мне осталось только выложить

**Complete response:** [paste the full response from the chat]

**Evaluation:** [Output used: README.md, AGENTS.md, UML sources, report draft, tests/check-content.js, .htaccess. Problems found: the AI could not know my personal facts and could not run browser tests, so those parts stay blank. Changes made: [..]. Verification: [..]]

# Exchange 3 — Testing

**Prompt (exact):** [paste your prompt — see Prompt_Pack.md, prompt 3]
**Complete response:** [paste]
**Evaluation:** [..]

# Exchange 4 — Debugging

**Prompt (exact):** [paste — describe a real defect you observed, or use prompt 4]
**Complete response:** [paste]
**Evaluation:** [..]

# Exchange 5 — Agentic code review

**Prompt (exact):** [paste — prompt 5, with the 4 source files attached]
**Complete response:** [paste]
**Evaluation:** [Which findings did you verify yourself and how? See report §7.1]

# Exchange 6 — Refactoring

**Prompt (exact):** [paste — prompt 6]
**Complete response:** [paste]
**Evaluation:** [Did `node tests/check-content.js` still pass? Did all three languages still work?]

# Summary of evaluation

| Question | Answer |
|---|---|
| What did the AI do well? | [..] |
| Where was it wrong or incomplete? | [..] |
| How did I verify the important claims? | [..] |
| What did I decide against the AI's suggestion? | Rejected migration to React/Tailwind (report DD-01, S-5) |
