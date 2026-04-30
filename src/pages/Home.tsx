import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/todo/AddTodoForm';
import TodoList from '@/components/todo/TodoList';
import FilterBar from '@/components/todo/FilterBar';
import TodoStats from '@/components/todo/TodoStats';
import styles from './Home.module.css';

export default function Home() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>My Todos</h1>
          <p className={styles.subtitle}>Stay organized, get things done</p>
        </header>

        <TodoStats
          total={totalCount}
          active={activeCount}
          completed={completedCount}
        />

        <AddTodoForm onAdd={addTodo} />

        <FilterBar filter={filter} onFilterChange={setFilter} />

        <TodoList
          todos={todos}
          filter={filter}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {completedCount > 0 && (
          <div className={styles.clearWrapper}>
            <button className={styles.clearBtn} onClick={clearCompleted}>
              Clear {completedCount} completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
