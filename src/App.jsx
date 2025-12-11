import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTodo();
  };

  return (
    <div className="app">
      <div className="header" id="myDIV">
        <h2>Lucy To Do List</h2>

        <div className="input-row">
          <input
            type="text"
            id="myInput"
            placeholder="Title..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="addBtn" onClick={addTodo}>
            Add
          </button>
        </div>
      </div>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={todo.completed ? "checked" : ""}
            onClick={() => toggleTodo(todo.id)}
          >
            {todo.text}
            <span
              className="close"
              onClick={(e) => {
                e.stopPropagation();
                deleteTodo(todo.id);
              }}
            >
              ×
            </span>
          </li>
        ))}
      </ul>

      <p className="footer">
        Total: <strong>{todos.length}</strong> | Done:{" "}
        <strong>{todos.filter((t) => t.completed).length}</strong>
      </p>
    </div>
  );
}

export default App;
