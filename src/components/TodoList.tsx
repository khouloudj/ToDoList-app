import React from 'react';
import { Todo } from '../App';

interface Props {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const TodoList = ({ todos, setTodos }: Props) => {
  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  if (todos.length === 0) {
    return (
      <div className="todolist">
        <p className="todolist-empty">No tasks yet — add one above</p>
      </div>
    );
  }

  return (
    <div className="todolist">
      {todos.map((el, i) => (
        <div className="todo" key={el.id}>
          <span className="todo-index">{String(i + 1).padStart(2, '0')}</span>
          <h3>{el.todo}</h3>
          <button
            className="todo-delete"
            onClick={() => handleDelete(el.id)}
            aria-label="Delete task"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default TodoList;