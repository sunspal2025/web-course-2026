import { memo } from 'react';
import TodoItem from '../../../task8/src/components/TodoItem';
export const MemoTodoItem = memo(TodoItem);
export default memo(function TodoList({ tasks, onToggle, onDelete }) {
  return tasks.length ? (
    <ul className="list">
      {tasks.map((task) => (
        <MemoTodoItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  ) : (
    <p className="empty">В этом списке пока нет задач.</p>
  );
});
