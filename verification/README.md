# Проверка новой редакции BSA

`npm ci`, однократно `npm run bdd:install --workspace=task14`, затем `npm test` запускают Jest, Vitest/RTL, Node test и Cucumber/Playwright BDD. Лог — bsa-results.txt. Проверяются модели игр, React 8/9, сортировки, мемоизация, все Express API сценарии и SQLite persistence.

Браузер: Python Playwright (`pip install -r verification/requirements.txt`, затем `playwright install chromium`). Сначала `npm run build` и `node scripts/publish-static.mjs`, статический сервер `npm run serve` на :8080.

Для bsa_browser.py нужны **отдельные тестовые серверы**, чтобы не изменять рабочие базы:

```bash
PORT=3301 DATABASE_PATH=/tmp/course-bsa-express.sqlite node task10-11/server/server.js
# В другом терминале из task12-13:
DATABASE_PATH=/tmp/course-bsa-next.sqlite node ../node_modules/next/dist/bin/next start --port 3300
```

Оба тестовых файла при первом запуске создают по две учебные записи. Сценарии создают/удаляют QA-операции. Для чистого повторения остановить тестовые серверы и удалить только эти временные базы.

```bash
python verification/browser_static.py
python verification/bsa_browser.py
python verification/snake_timing.py
python verification/dom_browser.py
```

browser_frameworks.py оставлен как совместимая точка запуска bsa_browser.py. Исторические отчёты до новой редакции не отражают текущую нумерацию; актуальные — bsa-results.txt, backend-results.txt, deployment-results.txt.

Проверка объединённых папок, 13 карточек и прежних адресов: `python verification/paired_navigation.py`.

Результаты объединения папок и каталога: [paired-results.txt](paired-results.txt). Vercel Root Directory уже настроен на task12-13; актуальная проверка — [vercel-setup-results.txt](vercel-setup-results.txt).

Полная повторная проверка 29.11.2026: [audit-2026-11-29.txt](audit-2026-11-29.txt).
Дополнительно к сценариям выше: `python verification/paired_navigation.py`,
`python verification/redesign_browser.py`, `python verification/motion_browser.py`.
Для последних двух используется тот же отдельный Next.js на :3300.

BDD лабы 14: после `npm ci` выполнить `npm run bdd:install --workspace=task14`.
`npm run test:bdd` запускает пять Cucumber/Playwright-сценариев React Todo;
они также включены в `npm test`. Ручной сервер для BDD не нужен.
