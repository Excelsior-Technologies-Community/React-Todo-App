import React, { useEffect, useState } from "react";
import TodoItem from "./components/TodoItem";
import { API } from "./api";

const App = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const res = await API.get("/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!text) return;
    await API.post("/todos", { text });
    setText("");
    fetchTodos();
  };

  const updateTodo = async (id, data) => {
    await API.put(`/todos/${id}`, data);
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await API.delete(`/todos/${id}`);
    fetchTodos();
  };

  return (
    <div style={{ width: "400px", margin: "auto", paddingTop: "50px" }}>
      <h2>MERN To-Do List</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTodo}>Add</button>

      <div style={{ marginTop: "20px" }}>
        {todos.map((todo) => (
          <TodoItem
            key={todo._id}
            todo={todo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
