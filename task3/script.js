'use strict';
function startTodo() {
  let tasks = [];
  let nextId = 1;
  let currentFilter = 'all';
  const form = document.querySelector('#todo-form');
  const input = document.querySelector('#task-input');
  const list = document.querySelector('#tasks');
  const stats = document.querySelector('#stats');
  const empty = document.querySelector('#empty');
  const error = document.querySelector('#error');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  function render() {
    const focused = document.activeElement;
    const focusedId = focused?.closest('[data-task-id]')?.dataset.taskId;
    const focusedAction = focused?.dataset.action;
    const fragment = document.createDocumentFragment();
    const visible = tasks.filter(
      (task) =>
        currentFilter === 'all' ||
        (currentFilter === 'completed' ? task.completed : !task.completed),
    );
    visible.forEach((task) => {
      const li = document.createElement('li');
      li.dataset.taskId = String(task.id);
      li.classList.toggle('completed', task.completed);
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.completed;
      checkbox.setAttribute('aria-label', `Выполнено: ${task.text}`);
      checkbox.dataset.action = 'toggle';
      const text = document.createElement('span');
      text.className = 'text';
      text.textContent = task.text;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'secondary';
      remove.textContent = 'Удалить';
      remove.setAttribute('aria-label', `Удалить: ${task.text}`);
      remove.dataset.action = 'remove';
      li.append(checkbox, text, remove);
      fragment.append(li);
    });
    list.replaceChildren(fragment);
    // Сохраняем клавиатурный фокус после перерисовки чекбокса.
    if (focusedId && focusedAction) {
      const row = [...list.children].find((element) => element.dataset.taskId === focusedId);
      row?.querySelector(`[data-action="${focusedAction}"]`)?.focus({ preventScroll: true });
    }
    const completed = tasks.filter((task) => task.completed).length;
    stats.textContent = `Всего: ${tasks.length}, Осталось: ${tasks.length - completed}, Выполнено: ${completed}`;
    empty.hidden = visible.length > 0;
    empty.textContent = tasks.length
      ? 'В этом фильтре задач нет.'
      : 'Пока пусто. Добавьте первую задачу.';
    filterButtons.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.filter === currentFilter)),
    );
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    error.textContent = text ? '' : 'Введите текст задачи.';
    input.setAttribute('aria-invalid', String(!text));
    if (!text) {
      input.focus();
      return;
    }
    tasks.push({ id: nextId++, text, completed: false });
    input.value = '';
    render();
    input.focus();
  });
  filterButtons.forEach((button) =>
    button.addEventListener('click', () => {
      currentFilter = button.dataset.filter;
      render();
    }),
  );
  render();

  // Делегирование: два обработчика на весь список вместо новых на каждую задачу.
  list.addEventListener('change', (event) => {
    if (!event.target.matches('[data-action="toggle"]')) return;
    const id = Number(event.target.closest('[data-task-id]').dataset.taskId);
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: event.target.checked } : task,
    );
    render();
  });
  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action="remove"]');
    if (!button || !list.contains(button)) return;
    const id = Number(button.closest('[data-task-id]').dataset.taskId);
    tasks = tasks.filter((task) => task.id !== id);
    render();
    input.focus();
  });
}
startTodo();
