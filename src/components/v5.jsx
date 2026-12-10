"use client";

import { useState } from "react";

export const V5 = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const check = (id) => {
    const shineCheck = todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
    );
    setTodos(shineCheck);
  };
  const ustgah = (id) => {
    const shineTodos = todos.filter((todo) => todo.id !== id);
    setTodos(shineTodos);
  };
  const addTodo = () => {
    if (text.trim() === "") return;
    setTodos([
      {
        id: Date.now(),
        name: text,
        isCompleted: false,
      },
      ...todos,
    ]);
    setText("");
  };
  return (
    <div className="mt-2 bg-amber-900">
      <input
        type="text"
        placeholder="TASK name"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
        }}
      />
      <button onClick={addTodo}>add</button>
      {todos.map((todo) => {
        return (
          <div key={todo.id} className="flex gap-2">
            <input
              type="checkbox"
              checked={todo.isCompleted}
              onChange={() => check(todo.id)}
            />
            <span className={todo.isCompleted ? "line-through" : ""}>
              {todo.name}
            </span>
            <button
              onClick={() => {
                ustgah(todo.id);
              }}
            >
              ustgah
            </button>
          </div>
        );
      })}
    </div>
  );
};
