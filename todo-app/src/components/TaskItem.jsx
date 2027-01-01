export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const { id, title, due, done } = task
  return (
    <li className={done ? 'done' : ''}>
      <input type="checkbox" checked={done} onChange={() => onToggle(id)} aria-label={`Mark ${title} completed`} />
      <div className="info">
        <strong>{title}</strong>
        <small>{done ? 'Completed' : 'Pending'}{due && `, due ${due}`}</small>
      </div>
      <button onClick={() => onEdit(id)}>Edit</button>
      <button onClick={() => onDelete(id)}>Delete</button>
    </li>
  )
}
