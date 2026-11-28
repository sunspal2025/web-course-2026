# React Todo · компоненты и состояние

Из корня: `npm ci`, `npm run dev --workspace=task8`, открыть http://localhost:5173/source.html. На Pages готовая версия — `task8/published/`.
App вызывает контроллер-hook со state задач и передаёт props в View; model.js содержит операции и реестр фильтров. TodoForm имеет локальный ввод и выбор состояния новой задачи; TodoItem получает данные/колбэки через props, key — UUID. В этой версии намеренно нет memo/useMemo/useCallback; после обновления задачи очищаются.
