import { useState } from "react";
import "./Todo.css";

function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;
    const now = new Date();
    const dateTime = now.toString().slice(0, 25);
    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      date: dateTime,
    };
    setTodos([...todos, newTask]);
    setTask("");
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="main">
      <h1>My Todos</h1>
      <div>
        <input
          className="add"
          type="text"
          value={task}
          placeholder="Enter your task..."
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="addbtn" onClick={addTask}>
          Add
        </button>
      </div>

      <ul>
        {todos.length === 0 ? (
          <h2>No tasks yet!</h2>
        ) : (
          todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <div className="left">
                <div>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                  />
                  <span className={todo.completed ? "completed" : ""}>
                    {todo.text}
                  </span>
                </div>
                <div className="date">{todo.date}</div>
              </div>
              <button className="delete-btn" onClick={() => deleteTask(todo.id)}>
                ❌
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Todo;
