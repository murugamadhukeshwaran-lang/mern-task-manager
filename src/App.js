import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/tasks");
      if (!res.ok) throw new Error("Could not load tasks");
      const data = await res.json();
      setTasks(data);
      setError("");
    } catch (err) {
      setError("Could not load tasks. Check that the backend is running.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD TASK
  const addTask = async () => {
    if (!title || !description) return;

    try {
    const response = await fetch("http://127.0.0.1:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description, priority }),
    });
    if (!response.ok) throw new Error("Task request failed");

    setTitle("");
    setDescription("");
    setPriority("Low");

    await fetchTasks();
    } catch (err) {
      setError("Task request failed. Please check the server and try again.");
    }
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    try {
    const response = await fetch(`http://127.0.0.1:5000/tasks/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Task request failed");

    await fetchTasks();
    } catch (err) {
      setError("Task request failed. Please check the server and try again.");
    }
  };

  // COMPLETE TASK
  const completeTask = async (id) => {
    try {
    const response = await fetch(`http://127.0.0.1:5000/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: "Completed" }),
    });
    if (!response.ok) throw new Error("Task request failed");

    await fetchTasks();
    } catch (err) {
      setError("Task request failed. Please check the server and try again.");
    }
  };

  return (
    <div className="app">
      <h1>🔥 Student Task Manager</h1>

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button onClick={addTask}>Add Task</button>
      </div>

      {error && <p role="alert">{error}</p>}

      {/* TASK LIST */}
      <div className="task-container">
        {tasks.map((task) => (
          <div
            className={`task-card ${task.priority} ${task.status}`}
            key={task._id}
          >
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <span>{task.priority}</span>

            <div style={{ marginTop: "10px" }}>
              <button onClick={() => completeTask(task._id)}>Done</button>
              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;