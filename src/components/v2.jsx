"use client";

import { useState } from "react";

export const V2 = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const addTodo = () => {
    setTodos([
      {
        id: todos.length + 1,
        name: text,
        isCompleted: false,
      },
      ...todos,
    ]);
    setText("");
  };
  return (
    <div
      className="mt-5
    bg-amber-200"
    >
      <input
        value={text}
        type="text"
        placeholder="taskaa bichne uu"
        onChange={(event) => {
          setText(event.target.value);
        }}
      />
      <button onClick={addTodo}>add</button>
      {todos.map((todo) => {
        return <div key={todo.id}>{todo.name}</div>;
      })}
    </div>
  );
};
