# React Todo · сохранение и оптимизация

Из корня: `npm ci`, `npm run dev --workspace=task9`, открыть http://localhost:5174/source.html. На Pages — `task9/published/`.
`src/model.js` содержит реестр сортировок и localStorage; controller.js — useEffect, useMemo для выбранного/отсортированного списка и useCallback для действий; view.jsx и memo-компоненты — представление. Сортировка копирует массив. Неизменённые задачи сохраняют ссылки, поэтому React.memo пропускает их рендер. Проверка отсутствия лишних рендеров — task14/optimization.react.test.js. Добавление фильтра/сортировки — новая запись в реестре.
