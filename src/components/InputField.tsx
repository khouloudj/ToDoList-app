import React, { useRef } from 'react';
import { Todo } from '../App';

interface Props {
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const InputField = ({ todo, setTodo, todos, setTodos }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (!todo.trim()) return;
    setTodos([...todos, { id: Date.now(), todo: todo.trim() }]);
    setTodo('');
    if (inputRef.current) inputRef.current.value = '';
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className="input">
      <input
        ref={inputRef}
        type="text"
        placeholder="Add a new task…"
        onChange={(e) => setTodo(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default InputField;