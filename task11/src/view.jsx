import TodoForm from '../../task10/src/components/TodoForm';
import TodoList from '../../task10/src/components/TodoList';
import Filters from '../../task10/src/components/Filters';
import Stats from '../../task10/src/components/Stats';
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
        <span>Работа 11 · React + useEffect</span>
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
            <Filters filter={filter} onFilter={setFilter} />
            <label>
              Сортировка
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="newest">Сначала новые</option>
                <option value="oldest">Сначала старые</option>
                <option value="alpha">По алфавиту</option>
              </select>
            </label>
          </div>
          <Stats tasks={tasks} />
          <TodoList tasks={visible} onToggle={toggle} onDelete={remove} />
        </section>
      </main>
      <footer className="page-footer">Пальцев Вячеслав · Группа 11</footer>
    </>
  );
}
