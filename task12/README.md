# Zen-Money · Next.js со своим API

Из корня `npm ci`, `npm run dev --workspace=task12`, открыть http://localhost:3000. Отдельные Express/json-server не нужны. Сборка: `npm run build --workspace=task12`, запуск: `npm start --workspace=task12`.
`app/api/categories/route.js` — GET/POST; `app/api/transactions/route.js` — GET с SQL-фильтрами/POST; `[id]/route.js` — GET/PUT/DELETE. `lib/db.js` хранит одно подключение, schema/repository/validation переиспользуются из shared/finance. База создаётся в data/database.sqlite, путь можно задать DATABASE_PATH. MVC интерфейса: models/, controllers/, views/. Все клиентские запросы относительные `/api/...`.

Маршруты: /, /add, /stats, /transaction/[id]; навигация через next/link. Есть создание категорий, серверные фильтры, полный CRUD и обработка ошибок.
