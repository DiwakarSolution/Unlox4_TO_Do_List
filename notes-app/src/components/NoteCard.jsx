export default function NoteCard({ note, onEdit, onDelete }) {
  const { id, title, body, category, created, updated } = note
  return (
    <article>
      <h3>{title}</h3>
      <small>{category}</small>
      <p>{body}</p>
      <small>Created: {created}</small>
      {updated && <small>Edited: {updated}</small>}
      <div className="bar">
        <button onClick={() => onEdit(id)}>Edit</button>
        <button onClick={() => onDelete(id)}>Delete</button>
      </div>
    </article>
  )
}
