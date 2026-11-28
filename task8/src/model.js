export function createTask(text, completed = false) {
  return { id: crypto.randomUUID(), text, completed, createdAt: Date.now() };
}
export function toggleTask(tasks, id) {
  return tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task));
}
export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}
export function filterTasks(tasks, filter) {
  return tasks.filter(taskFilters[filter]?.matches ?? taskFilters.all.matches);
}

export const taskFilters = {
  all: { label: 'Все', matches: () => true },
  active: { label: 'Активные', matches: (task) => !task.completed },
  completed: { label: 'Завершённые', matches: (task) => task.completed },
};
