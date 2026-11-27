export function createTask(text) {
  return { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() };
}
export function toggleTask(tasks, id) {
  return tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task));
}
export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}
export function filterTasks(tasks, filter) {
  return tasks.filter(
    (task) => filter === 'all' || (filter === 'completed' ? task.completed : !task.completed),
  );
}
