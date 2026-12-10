"use client";

import { useState } from "react";

export const V3 = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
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
    <div className="mt-5 bg-amber-400">
      <input
        type="text"
        placeholder="task bich"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
        }}
      />
      <button onClick={addTodo}>add</button>
      {todos.map((todo) => {
        return (
          <div key={todo.id}>
            {todo.name}
            <button onClick={() => ustgah(todo.id)}>ustgah</button>
          </div>
        );
      })}
    </div>
  );
};
