import { useState, useMemo } from 'react';
import { Todo } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { TodoFilters } from './components/TodoFilters';
import { TodoStats } from './components/TodoStats';

type FilterType = 'all' | 'active' | 'completed';

function generateId(): string {
  return crypto.randomUUID();
}

export default function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const activeCount = useMemo(
    () => todos.filter((todo) => !todo.completed).length,
    [todos]
  );

  const hasCompleted = useMemo(
    () => todos.some((todo) => todo.completed),
    [todos]
  );

  return (
    <div className="min-h-screen bg-stone-50 py-16 px-4">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-semibold text-gray-800 mb-10 text-center tracking-tight">
          Todo App
        </h1>
        <div className="bg-white border border-gray-200 shadow-sm p-8">
          <TodoForm onAdd={addTodo} />
          <TodoFilters filter={filter} onFilterChange={setFilter} />
          <div className="mt-6">
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          </div>
          <div className="mt-8 pt-6 border-t border-gray-200">
            <TodoStats
              activeCount={activeCount}
              hasCompleted={hasCompleted}
              onClearCompleted={clearCompleted}
            />
          </div>
        </div>
      </div>
    </div>
  );
}