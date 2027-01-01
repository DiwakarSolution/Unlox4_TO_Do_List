import { useState } from 'react'
import { categories } from '../categories'

export default function NoteForm({ note, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: note?.title ?? '', body: note?.body ?? '', category: note?.category ?? categories[0],
  })
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    onSave(form)
    setForm({ ...form, title: '', body: '' })
  }

  return (
    <form onSubmit={submit}>
      <input name="title" value={form.title} onChange={change} placeholder="Note title" />
      <select name="category" value={form.category} onChange={change}>
        {categories.map((c) => <option key={c}>{c}</option>)}
      </select>
      <textarea name="body" value={form.body} onChange={change} placeholder="Write your note" />
      <button className="primary">{note ? 'Save note' : 'Add note'}</button>
      {note && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  )
}
