import { ClipboardList } from 'lucide-react';
import { Todo, FilterType } from '@/types';
import TodoItem from './TodoItem';
import styles from './TodoList.module.css';

type TodoListProps = {
  todos: Todo[];
  filter: FilterType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoList({ todos, filter, onToggle, onDelete, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    const emptyMessages: Record<FilterType, string> = {
      all: 'No todos yet. Add one above!',
      active: 'No active todos. Great job!',
      completed: 'No completed todos yet.',
    };

    return (
      <div className={styles.empty}>
        <ClipboardList size={48} strokeWidth={1.5} className={styles.emptyIcon} />
        <p className={styles.emptyText}>{emptyMessages[filter]}</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
