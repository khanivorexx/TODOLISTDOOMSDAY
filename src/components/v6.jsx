"use client";

import { useState } from "react";

export const V6 = () => {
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
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br from-[#132219] via-[#1e3226] to-[#2e4c42] relative overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-emerald-400/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-teal-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md p-7 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/25 shadow-[0_8px_32px_0_rgba(0,0,0,0.35)] text-white">
        <div className="flex items-center gap-3 text-2xl font-semibold tracking-tight mb-6">
          <svg
            xmlns="http://w3.org"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white/90"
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

        <div className="mb-6 flex items-center gap-3">
          <input
            className="w-full px-4 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white placeholder-white/50 outline-none focus:bg-white/15 focus:border-white/50 shadow-inner transition-all"
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            type="text"
            placeholder="what do you want?"
          />
          <button
            onClick={addTodo}
            disabled={text.trim() === ""}
            className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-xl font-medium border transition-all ${
              text.trim() !== ""
                ? "bg-white/25 border-white/50 text-white shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:bg-white/35 active:scale-95 cursor-pointer"
                : "bg-white/5 border-white/15 text-white/30 cursor-not-allowed"
            }`}
          >
            +
          </button>
        </div>

        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-1 p-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
            <button
              onClick={() => setFilter("all")}
              className={`px-3.5 py-1 rounded-full text-sm transition-all cursor-pointer ${
                filter === "all"
                  ? "bg-white/25 text-white font-medium shadow-sm border border-white/30"
                  : "text-white/65 hover:text-white"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("active")}
              className={`px-3.5 py-1 rounded-full text-sm transition-all cursor-pointer ${
                filter === "active"
                  ? "bg-white/25 text-white font-medium shadow-sm border border-white/30"
                  : "text-white/65 hover:text-white"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-3.5 py-1 rounded-full text-sm transition-all cursor-pointer ${
                filter === "completed"
                  ? "bg-white/25 text-white font-medium shadow-sm border border-white/30"
                  : "text-white/65 hover:text-white"
              }`}
            >
              Completed
            </button>
          </div>

          <span
            className={`w-8 h-8 rounded-full text-xs font-medium flex items-center justify-center border border-white/25 shadow-inner transition-colors ${
              filterTodos.length === 0 ? "bg-[#6f7d7b]/80" : "bg-[#1e3226]/90"
            }`}
          >
            {filterTodos.length}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {filterTodos.length === 0 ? (
            <p className="text-center py-6 text-white/50 text-sm">
              Your list starts here
            </p>
          ) : (
            filterTodos.map((todo) => {
              return (
                <div
                  key={todo.id}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md shadow-sm transition-all group"
                >
                  <label className="relative flex items-center justify-center cursor-pointer">
                    <input
                      type="checkbox"
                      onChange={() => check(todo.id)}
                      checked={todo.isCompleted}
                      className="peer appearance-none w-5 h-5 rounded-full border border-white/40 bg-white/10 checked:bg-emerald-400/80 checked:border-emerald-200 transition-all cursor-pointer"
                    />
                    <svg
                      className="absolute w-3 h-3 text-[#1e3226] pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity"
                      xmlns="http://w3.org"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </label>

                  <div className="flex w-full justify-between items-center">
                    <span
                      className={`text-sm transition-all ${
                        todo.isCompleted
                          ? "line-through text-white/45"
                          : "text-white/95"
                      }`}
                    >
                      {todo.name}
                    </span>
                    <button
                      className="text-white/50 hover:text-red-300 hover:scale-110 active:rotate-12 transition-all cursor-pointer"
                      onClick={() => ustgah(todo.id)}
                    >
                      <svg
                        xmlns="http://w3.org"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                        <path d="M3 6h18" />
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
