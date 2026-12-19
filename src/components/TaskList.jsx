export default function TaskList({ tasks, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <p className="muted">No tasks yet. Add one above.</p>;
  }

  return (
    <ul className="list">
      {tasks.map((task) => (
        <li key={task.id}>
          <span className={`title ${task.status === "done" ? "done" : ""}`}>
            {task.title}
          </span>
          <span className={`badge ${task.status}`}>{task.status}</span>
          <button className="secondary" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="danger" onClick={() => onDelete(task.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
