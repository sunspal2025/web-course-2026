import { useState, useEffect } from 'react';
import { selectTasks, readTasks, writeTasks } from './model';
import { createTask, toggleTask, removeTask } from '../../task10/src/model';

export function useTodoController() {
  const [tasks, setTasks] = useState(() => readTasks());
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [storageError, setStorageError] = useState('');
  useEffect(() => {
    try {
      writeTasks(tasks);
      setStorageError('');
    } catch {
      setStorageError('Не удалось сохранить задачи в браузере.');
    }
  }, [tasks]);
  function add(text) {
    setTasks((previous) => [...previous, createTask(text)]);
  }
  function toggle(id) {
    setTasks((previous) => toggleTask(previous, id));
  }
  function remove(id) {
    setTasks((previous) => removeTask(previous, id));
  }

  return {
    tasks,
    filter,
    sort,
    storageError,
    add,
    toggle,
    remove,
    setFilter,
    setSort,
    visible: selectTasks(tasks, filter, sort),
  };
}
