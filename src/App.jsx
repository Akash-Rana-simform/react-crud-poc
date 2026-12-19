import { useState } from "react";
import { useLocalStorage } from "./useLocalStorage.js";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

const SEED = [
  { id: 1, title: "Learn components and props", status: "done" },
  { id: 2, title: "Learn useState and useEffect", status: "todo" },
];

export default function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", SEED);
  const [editing, setEditing] = useState(null); // task being edited, or null

  // CREATE
  const addTask = (data) => {
    setTasks((prev) => [...prev, { id: Date.now(), ...data }]);
  };

  // UPDATE
  const updateTask = (id, data) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
    setEditing(null);
  };

  // DELETE
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editing?.id === id) setEditing(null);
  };

  return (
    <main className="container">
      <h1>React CRUD POC</h1>
      <p className="muted">Tasks are stored in your browser's localStorage.</p>

      <TaskForm
        key={editing?.id ?? "new"}
        editing={editing}
        onCreate={addTask}
        onUpdate={updateTask}
        onCancel={() => setEditing(null)}
      />

      {/* READ */}
      <TaskList tasks={tasks} onEdit={setEditing} onDelete={deleteTask} />
    </main>
  );
}
