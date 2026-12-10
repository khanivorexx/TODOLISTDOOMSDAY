"use client";

import { useState } from "react";

export const Input = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const addTodo = () => {
    if (text.trim() === "") return;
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
    <div>
      <div className="flex items-center gap-2 text-2xl">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="black"
          stroke-Width="2"
          stroke-Linecap="round"
          stroke-Linejoin="round"
          className="lucide lucide-clipboard-list preview-icon"
        >
          <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="M12 11h4" />
          <path d="M12 16h4" />
          <path d="M8 11h.01" />
          <path d="M8 16h.01" />
        </svg>
        <p>My Tasks</p>
      </div>
      <div
        className="
      mt-5
      mb-5
      flex
      gap-3
      "
      >
        <input
          value={text}
          onChange={(event) => {
            setText(event.target.value);
          }}
          className="
        w-70
        px-2
        py-1
        border
        rounded-2xl"
          type="text"
          placeholder="What needs to get done?"
        />
        <button
          onClick={addTodo}
          className="
        border
        rounded-2xl
        px-3
        py-1
        hover:bg-black
        hover:text-white
        active:scale-95"
        >
          + Add task
        </button>
      </div>
      {todos.map((todo) => {
        return <div key={todo.id}>{todo.name}</div>;
      })}
    </div>
  );
};
