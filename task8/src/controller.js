import { useState } from 'react';
import { createTask, toggleTask, removeTask, filterTasks } from './model';

export function useTodoController() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const visible = filterTasks(tasks, filter);
  function add(text, completed) {
    setTasks((previous) => [...previous, createTask(text, completed)]);
  }
  function toggle(id) {
    setTasks((previous) => toggleTask(previous, id));
  }
  function remove(id) {
    setTasks((previous) => removeTask(previous, id));
  }

  return { tasks, filter, visible, add, toggle, remove, setFilter };
}

export function useTodoFormController(onAdd) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState(false);
  function submit(event) {
    event.preventDefault();
    const value = text.trim();
    if (!value) {
      setError('Введите текст задачи.');
      return;
    }
    onAdd(value, completed);
    setText('');
    setError('');
  }

  return { text, setText, error, submit, completed, setCompleted };
}
