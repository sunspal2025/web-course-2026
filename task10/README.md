# Zen-Money · собственный backend

Из корня: `npm ci`, `npm run server` (или `npm start --workspace=task10/server`). API: http://localhost:3001. SQLite создаётся автоматически в `task10/server/data/database.sqlite`, схема и демонстрационные категории/операции добавляются при первом запуске. В Git база не хранится.
Model — server/model.js и shared/finance; Controller — server/controller.js; View JSON — server/view.js; app.js связывает маршруты с контроллерами. Серверная валидация, foreign keys и параметризованные SQL-запросы обязательны. Фронтенд занятия 11 — ../task11/.

Для проверки: `npm run test:models`. [Лог реальных HTTP-запросов](../verification/backend-results.txt) включает GET, POST, PUT, DELETE, фильтры и ошибки. Подробности запуска — [server/README.md](server/README.md).
