"use client";

import { useState } from "react";

export const V7 = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const filterTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.isCompleted;
    if (filter === "completed") return todo.isCompleted;
    return true;
  });
  const check = (id) => {
    const shineCheck = todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
    );
    setTodos(shineCheck);
  };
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
    <div className="m-7">
      <input
        type="text"
        placeholder="taskaa oruulna uu"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
        }}
      />
      <button onClick={addTodo}>+</button>

      <div className="flex gap-3 mt-2">
        <button
          className={filter === "all" ? "font-bold underline" : ""}
          onClick={() => {
            setFilter("all");
          }}
        >
          all
        </button>
        <button
          className={filter === "active" ? "font-bold underline" : ""}
          onClick={() => {
            setFilter("active");
          }}
        >
          active
        </button>
        <button
          className={filter === "completed" ? "font-bold underline" : ""}
          onClick={() => {
            setFilter("completed");
          }}
        >
          completed
        </button>
        <span>{filterTodos.length}</span>
      </div>
      <div>
        {filterTodos.length === 0 ? (
          <p className="mt-2">your list starts here</p>
        ) : (
          filterTodos.map((todo) => {
            return (
              <div className="flex gap-2" key={todo.id}>
                <input
                  type="checkbox"
                  onChange={() => check(todo.id)}
                  checked={todo.isCompleted}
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
          })
        )}
      </div>
    </div>
  );
};
