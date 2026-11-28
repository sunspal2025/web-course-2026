# Архитектура по актуальному заданию BSA

Задание: [requirements/labs-bsa.md](requirements/labs-bsa.md). Номера берём из заголовков, поскольку внутри разделов сохранились старые упоминания 8–9.

| Лаба | Model | View | Controller |
| --- | --- | --- | --- |
| 3 | Локальный массив в startTodo | DOM в render | События в script.js, монолит с функциями |
| 4 | task4/model.mjs: createBullsAndCowsModel | task4/view.mjs | task4/controller.mjs |
| 5 | task5/model.mjs: createSimonModel | task5/view.mjs + звук | task5/controller.mjs + таймеры |
| 6 | task6/model.mjs: createSnakeModel | task6/view.mjs, Canvas | task6/controller.mjs, rAF |
| 7 | task7/model.mjs: createFeedModel | task7/view.mjs, DOM/observer | task7/controller.mjs, debounce |
| 8 | task8/src/model.js, реестр фильтров | src/view.jsx и components | src/controller.js, hook вызывается App |
| 9 | task9/src/model.js, реестр сортировок/storage | src/view.jsx и memo-компоненты | src/controller.js, useMemo/useCallback/useEffect |
| 10 | shared/finance: SQLite/правила/SQL, server/model.js | server/view.js: JSON-ответы | server/controller.js, app.js: маршруты |
| 11 | task11/model.js, api.js | task11/view.js: DOM | task11/controller.js, main.js запускает |
| 12–13 | shared/finance + task12/lib/db.js + models/ | task12/views/ и JSX-компоненты | app/api Route Handlers и controllers/ |
| 14 | Тестирует модели | RTL проверяет DOM | Отдельного приложения нет |
| 15–16 | task15/src/app/model.ts, DI через todo.service.ts | view.html | controller.ts, AppComponent связывает слои |

В играх 4–6 нет классов и IIFE: именованные фабричные функции возвращают объекты с локальным состоянием. Controller подключается в HTML напрямую как ES-модуль; отдельный script.js не нужен. В task3 состояние находится внутри именованной функции запуска, нет классов, IIFE и for/while.

DOM принадлежит представлениям: постоянные узлы кешируются, динамические списки собираются через DocumentFragment, пользовательский/сетевой текст вставляется textContent. Обработчики постоянных элементов связываются при запуске; в task3 применяется делегирование и сохранение фокуса. В React/Next/Angular DOM управляется шаблонами и стабильными key/trackBy.

## Данные и API

- 8 — React state без сохранения, 9 — localStorage для задач, memo-оптимизация; backend не требуется.
- 10/11 — Express на :3001 и SQLite. category_id/type/from/to обрабатываются SQL WHERE с параметрами, не фильтрацией операций на клиенте. Сводка считается по полному отдельному набору данных. Сервер валидирует тело независимо от frontend.
- 12/13 — собственные /api/... в Next.js; Express отдельно не запускается. SQL и валидация переиспользуются, HTTP-адаптер меняется. lib/db.js сохраняет одно подключение на процесс. Локальная SQLite постоянная, Vercel /tmp — временная (см. task13).

## Запуск и проверка

Из корня: npm ci; npm test; npm run build. Статика: npm run serve. React: npm run dev --workspace=task8 или task9. Express: npm run server, frontend http://localhost:8080/task11/. Next: npm run dev --workspace=task12. Angular: npm run dev --workspace=task15.

Результаты: verification/bsa-results.txt. Браузерные сценарии: browser_static.py, bsa_browser.py; memo проверяется в task14/optimization.react.test.js; API — verification/finance-api.test.mjs. Тесты используют временные SQLite-файлы и отдельные порты 3300/3301, не пользовательский сервер.
