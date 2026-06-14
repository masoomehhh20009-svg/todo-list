"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function Page() {
  const [todo, setTodo] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!todo.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: todo,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTodo("");
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const filteredTodos = todos
    .filter((todo) => todo.text.toLowerCase().includes(search.toLowerCase()))
    .filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    });

  return (
    <>
      <h1 className="text-center text-5xl font-bold mt-12">TODO LIST</h1>

      <div className="m-auto w-6/12 rounded-lg h-fit bg-[#9fbec3] p-5 mt-8">
        <div className="flex justify-between m-3 items-center gap-2">
          <input
            type="text"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            placeholder="Add a new todo"
            className="text-[#1c1d21] outline-none border-[#1c1d21] border-2 p-2 w-10/12 h-10 rounded-lg"
          />

          <button
            onClick={addTodo}
            className="bg-[#1c1d21] text-[#9fbec3] p-2 w-2/12 h-10 rounded-lg cursor-pointer"
          >
            Add
          </button>
        </div>

        <div className="flex justify-between m-3 items-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search a todo"
            className="text-[#1c1d21] outline-none border-[#1c1d21] border-2 p-2 w-full h-10 rounded-lg"
          />
        </div>

        <div className="flex gap-3 m-3">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg cursor-pointer ${
              filter === "all"
                ? "bg-[#1c1d21] border-2 rounded-lg border-[#1c1d21] text-[#9fbec3]"
                : "bg-[#9fbec3] border-2 rounded-lg border-[#1c1d21] text-black"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("active")}
            className={`px-4 py-2 rounded-lg cursor-pointer ${
              filter === "active"
                ? "bg-[#1c1d21] border-2 rounded-lg border-[#1c1d21] text-[#9fbec3]"
                : "bg-[#9fbec3] border-2 rounded-lg border-[#1c1d21] text-black"
            }`}
          >
            Active
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 rounded-lg cursor-pointer ${
              filter === "completed"
                ? "bg-[#1c1d21] border-2 rounded-lg border-[#1c1d21] text-[#9fbec3]"
                : "bg-[#9fbec3] border-2 rounded-lg border-[#1c1d21] text-black"
            }`}
          >
            Completed
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {filteredTodos.length === 0 ? (
            <p className="text-center text-gray-700">No todos found</p>
          ) : (
            filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className="bg-[#0a1620] text-[#9fbec3] p-4 rounded-lg flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="w-5 h-5"
                  />

                  <p
                    className={
                      todo.completed ? "line-through text-gray-500" : ""
                    }
                  >
                    {todo.text}
                  </p>
                </div>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="bg-[#a12121] text-[#ffe3e3] px-3 py-1 rounded-lg cursor-pointer"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <div className="mt-8 border-t border-[#1c1d21] pt-4 flex justify-between font-bold text-[#1c1d21]">
          <span>Total: {todos.length}</span>

          <span>
            Remaining: {todos.filter((todo) => !todo.completed).length}
          </span>

          <span>
            Completed: {todos.filter((todo) => todo.completed).length}
          </span>
        </div>
      </div>
    </>
  );
}
