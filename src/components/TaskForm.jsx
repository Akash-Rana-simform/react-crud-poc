import { useState } from "react";

export default function TaskForm({ editing, onCreate, onUpdate, onCancel }) {
  const [title, setTitle] = useState(editing?.title ?? "");
  const [status, setStatus] = useState(editing?.status ?? "todo");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    if (editing) {
      onUpdate(editing.id, { title: trimmed, status });
    } else {
      onCreate({ title: trimmed, status });
      setTitle("");
      setStatus("todo");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        aria-label="Task title"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        aria-label="Status"
      >
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>
      <button type="submit">{editing ? "Save" : "Add"}</button>
      {editing && (
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
