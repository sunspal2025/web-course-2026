# JavaScript и веб-разработка · 2026

Пальцев Вячеслав Витальевич · Группа 11

[Каталог работ](https://sunspal2025.github.io/web-course-2026/) · [Репозиторий](https://github.com/sunspal2025/web-course-2026)

## Работы

| Папка                             | Работа                                        | Как проверить                                                                         |
| --------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| [task0/](task0/README.md)         | Организация репозитория                       | [Открыть](https://sunspal2025.github.io/web-course-2026/task0/)                       |
| [task1/](task1/README.md)         | Семантическое резюме                          | [Открыть](https://sunspal2025.github.io/web-course-2026/task1/)                       |
| [task2/](task2/README.md)         | Адаптивный лендинг                            | [Открыть](https://sunspal2025.github.io/web-course-2026/task2/)                       |
| [task3/](task3/README.md)         | Todo на JavaScript                            | [Открыть](https://sunspal2025.github.io/web-course-2026/task3/)                       |
| [task4/](task4/README.md)         | Быки и коровы                                 | [Открыть](https://sunspal2025.github.io/web-course-2026/task4/)                       |
| [task5/](task5/README.md)         | Simon                                         | [Открыть](https://sunspal2025.github.io/web-course-2026/task5/)                       |
| [task6/](task6/README.md)         | Змейка на Canvas                              | [Открыть](https://sunspal2025.github.io/web-course-2026/task6/)                       |
| [task7/](task7/README.md)         | Бесконечная лента                             | [Открыть](https://sunspal2025.github.io/web-course-2026/task7/)                       |
| [task8-9/](task8-9/README.md)     | 8–9: React Todo, сортировки, сохранение, memo | [Открыть](https://sunspal2025.github.io/web-course-2026/task8-9/published/)           |
| [task10-11/](task10-11/README.md) | 10–11: Express/SQLite + финансовый клиент     | [Открыть](https://sunspal2025.github.io/web-course-2026/task10-11/client/), нужен API |
| [task12-13/](task12-13/README.md) | 12–13: Next.js со своим API                   | [Vercel](https://web-course-2026-two.vercel.app/)                                     |
| [task14/](task14/README.md)       | 14: тестирование                              | npm test                                                                              |
| [task15-16/](task15-16/README.md) | 15–16: Angular Todo + защита                  | [Открыть](https://sunspal2025.github.io/web-course-2026/task15-16/published/)         |

## Установка и запуск

Требуется Node.js 22.12+ (проверено на 24.22.1), npm и Python 3 для простого HTTP-сервера. Все команды ниже выполняются из корня клонированного репозитория.

```bash
npm ci
npm run bdd:install --workspace=task14
npm test
npm run build
```

Обычные HTML-работы: `npm run serve`, открыть http://localhost:8080. Работы 0–7 не требуют npm-зависимостей.

| Приложение                | Команда                                      | Адрес                                   |
| ------------------------- | -------------------------------------------- | --------------------------------------- |
| Express API (лаба 10)     | `npm run server`                             | http://localhost:3001                   |
| Финансы (лаба 11)         | `npm run serve` + Express в другом терминале | http://localhost:8080/task10-11/client/ |
| React Todo (8–9)          | `npm run dev --workspace=task8-9`            | http://localhost:5173/source.html       |
| Next.js со встроенным API | `npm run dev --workspace=task12-13`          | http://localhost:3000                   |
| Angular Todo              | `npm run dev --workspace=task15-16`          | http://localhost:4200                   |

Для общего React Todo 8–9 сервер не нужен, задачи сохраняются в браузере. Для 10/11 операции находятся в SQLite за Express API. Для 12/13 всё находится в одном Next.js-процессе и отдельный сервер запускать не требуется. Старый json-server больше не используется.

## Публикация

GitHub Pages: `main / (root)`. HTML-работы публикуются напрямую. Для React и Angular в `published/` сохранены готовые production-сборки; обновление из исходников:

```bash
npm run publish:static
```

Next.js имеет серверный динамический маршрут и не запускается на статическом GitHub Pages. Его проект находится в `task12-13`, продолжение описано в `task12-13`. Первый деплой Vercel выполнен; [проект Vercel](https://vercel.com/slav6/web-course-2026). Публичный адрес: https://web-course-2026-two.vercel.app/. Встроенный API работает с SQLite; ограничения serverless описаны в task12-13/README.md.

Для №2 по согласованию используется собственный макет. Телефон в резюме — подписанный учебный пример.

## Проверка и защита

- [Результаты unit- и браузерных проверок](verification/README.md)
- [Чек-лист требований](CHECKLIST.md)
- [План защиты на 5–7 минут](task15-16/defense/README.md)
- [Карта кода и вопросы](task15-16/defense/CODE_GUIDE.md)

Каждая лабораторная имеет отдельные коммиты: реализация, оформление/документация, исправления по результатам проверок.

## Обновлённый профиль и оформление

Java-разработчик, сейчас Business Analyst в GP Solutions. На главной и в резюме используется фотография владельца. Дизайн всех работ объединён через design-system.css; [референс и принципы](DESIGN.md).

Текущий визуальный референс: Apple из [VoltAgent/awesome-design-md](https://github.com/voltagent/awesome-design-md/tree/main/design-md/apple). Точный анализ и лицензия сохранены в references/apple/, адаптация описана в DESIGN.md.

Архитектура MVC с отдельными файлами модели, представления и контроллера описана в [ARCHITECTURE.md](ARCHITECTURE.md).

Актуальное задание: [requirements/labs-bsa.md](requirements/labs-bsa.md). В исходном тексте внутри разделов встречаются старые номера 8–9 для backend; здесь номера соответствуют заголовкам: React 8/9, Express 10, frontend 11.

## Парные работы

Пары из задания объединены физически: task8-9, task10-11 (server/client), task12-13, task15-16 (приложение/defense). В каталоге — одна карточка на пару, всего 13 проектов. Старые task8/task9/task10/task11/task13/task15/task16 содержат только HTML-перенаправления для сохранения прежних ссылок. task12 тоже содержит только перенаправление; в настройках Vercel корневая папка должна быть task12-13. Дубликатов исходного кода нет.

BDD лабы 14: один раз `npm run bdd:install --workspace=task14` после `npm ci`;
затем `npm run test:bdd` или общий `npm test`. Cucumber + Playwright автоматически
поднимают тестовый сервер и проверяют пять сценариев. Отчёт: `test-results/bdd-report.html`.
