# Архитектура и работа с DOM

Начиная с работы 4 приложения разделены на отдельные файлы MVC:

- **Model** хранит данные, проверяет правила и общается с API/хранилищем. Не знает о DOM.
- **View** создаёт/обновляет DOM или Canvas, читает поля формы и передаёт пользовательские действия через callbacks. Не изменяет модель напрямую.
- **Controller** связывает модель и представление, обрабатывает сценарии, управляет таймерами/эффектами и вызывает отображение.

Путь действия: событие View → Controller → изменение Model → отображение View.

## Файлы по лабораторным

| Работа | Model | View | Controller / точка входа |
| --- | --- | --- | --- |
| 4 — Быки и коровы | `task4/model.mjs` | `task4/view.mjs` | `task4/controller.mjs`, запуск `script.js` |
| 5 — Simon | `task5/model.mjs` | `task5/view.mjs`, включая звук | `task5/controller.mjs`, запуск `script.js` |
| 6 — Змейка | `task6/model.mjs` | `task6/view.mjs`: Canvas + DOM-счётчики | `task6/controller.mjs`: rAF и фиксированный шаг, запуск `script.js` |
| 7 — Лента | `task7/model.mjs`: fetch, данные и поиск | `task7/view.mjs`: карточки и IntersectionObserver | `task7/controller.mjs`: загрузка, debounce и жизненный цикл |
| 8 — Финансы | `task8/model.js`, `api.js` | `task8/view.js` | `task8/controller.js`, запуск `main.js` |
| 9 — Расширение финансов | `task9/model.js` → общая модель task8 | `task9/view.js` → общее представление task8 | `task9/controller.js` связывает собственные импорты с общим контроллером, `main.js` запускает |
| 10 — React Todo | `task10/src/model.js` | `task10/src/view.jsx`, `components/*View.jsx` и компоненты отображения | `task10/src/controller.js`: hooks; `App.jsx` собирает слои |
| 11 — React persistence | `task11/src/model.js`, переиспользуемые операции task10 | `task11/src/view.jsx` + компоненты task10 | `task11/src/controller.js`, `App.jsx` |
| 12–13 — Next.js | `task12/models/finance.js`, `lib/api.js`, `lib/money.js` | `task12/views/*View.jsx`, компоненты оформления | `task12/controllers/use*Controller.js`; маршруты `app/` и контекст подключают слои |
| 14 — Тесты | Проверяем модели приложений | RTL проверяет DOM React | Отдельного MVC-приложения нет |
| 15–16 — Angular / защита | `task15/src/app/model.ts`, DI через `todo.service.ts` | `task15/src/app/view.html` | `task15/src/app/controller.ts`, компонент связывает шаблон и контроллер |

`task13` — публикация приложения из task12; `task14` — тестирование; `task16` — материалы защиты. Для них не создаём пустые model/view/controller, не участвующие в работе приложения.

`.mjs` — стандартное расширение ES-модулей. В HTML используется `type="module"`. Открывать проект нужно через HTTP (`npm run serve`), чтобы импорты работали.

## DOM

В обычном JavaScript ссылки на постоянные элементы сохраняются представлением, списки строятся вне документа через `DocumentFragment` и вставляются одним `replaceChildren`. Текст пользователя/сервера задаётся через `textContent`, не через `innerHTML`. В Todo task3 действия делегируются на список, фокус чекбокса сохраняется при перерисовке. Постоянные обработчики регистрируются один раз при запуске.

В React/Next.js DOM обновляется через JSX, props и state, со стабильными `key`. В Angular — через шаблон, bindings и `trackBy`. Ручные `createElement` внутри этих фреймворков не используются.

В змейке основной игровой экран остаётся Canvas: это требование лабораторной. DOM используется для управления, статуса и счётчиков. `model.update()` меняет состояние, `view.draw()` рисует; контроллер задаёт шаг 150 мс независимо от частоты кадров.

## Проверка

```bash
npm test
node --test verification/mvc-models.test.mjs
npm run build
node scripts/publish-static.mjs
```

Дополнительный набор моделей запускается отдельно через `npm run test:models` и входит в общий `npm test`. Чистая Angular-модель компилируется установленным TypeScript и проверяется без запуска Angular. Существующие Jest-тесты модели игры загружают ES-модуль через VM Modules. Браузерные сценарии находятся в `verification/browser_static.py`, `verification/browser_frameworks.py`, `verification/snake_timing.py` и `verification/dom_browser.py` (Python Playwright).

Финансовые проверки запускаются с отдельной копией `db.json` и API на порту 3301, чтобы не изменять пользовательские данные.
