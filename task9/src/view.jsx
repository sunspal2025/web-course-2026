import { memo } from 'react';
import { taskSorts } from './model';
import TodoForm from '../../task8/src/components/TodoForm';
import TodoList from './components/TodoList';
import Filters from '../../task8/src/components/Filters';
import Stats from '../../task8/src/components/Stats';
const MemoStats = memo(Stats);
const MemoFilters = memo(Filters);
export default function TodoView({
  tasks,
  filter,
  visible,
  add,
  toggle,
  remove,
  setFilter,
  sort,
  storageError,
  setSort,
}) {
  return (
    <>
      <header className="topbar">
        <a href="../../">ВП / Практикум</a>
        <span>Работа 09 · React + useEffect</span>
      </header>
      <main>
        <p className="eyebrow">Фокус / Сохранение и порядок</p>
        <h1>
          Ваш план.
          <br />В вашем порядке.
        </h1>
        <p className="lead">Задачи остаются в браузере после перезагрузки.</p>
        <section className="panel" aria-label="Задачи">
          <TodoForm onAdd={add} />
          <p className="error" role="alert">
            {storageError}
          </p>
          <div className="row">
            <MemoFilters filter={filter} onFilter={setFilter} />
            <label>
              Сортировка
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                {Object.entries(taskSorts).map(([value, item]) => (
                  <option key={value} value={value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <MemoStats tasks={tasks} />
          <TodoList tasks={visible} onToggle={toggle} onDelete={remove} />
        </section>
      </main>
      <footer className="page-footer">Пальцев Вячеслав · Группа 11</footer>
    </>
  );
}
