"use client";

import { useState } from "react";

export const V4 = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const ustgah = (id) => {
    const shineTodos = todos.filter((todo) => todo.id != id);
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
    <div className="mt-5 bg-red-600 ">
      <input
        type="text"
        value={text}
        placeholder="taskaaaa"
        onChange={(event) => {
          setText(event.target.value);
        }}
      />
      <button onClick={addTodo}>add</button>
      {todos.map((todo) => {
        return (
          <div className="flex flex-row gap-3" key={todo.id}>
            {todo.name}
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
