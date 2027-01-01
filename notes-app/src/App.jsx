import { useState } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import NoteForm from './components/NoteForm'
import NoteCard from './components/NoteCard'
import SearchBar from './components/SearchBar'
import { categories } from './categories'

export default function App() {
  const [notes, setNotes] = useLocalStorage('notes', [])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [editId, setEditId] = useState(null)
  const editing = notes.find((n) => n.id === editId)

  const saveNote = (data) => {
    const updated = new Date().toLocaleString()
    setNotes(editing
      ? notes.map((n) => (n.id === editId ? { ...n, ...data, updated } : n))
      : [{ id: Date.now(), created: updated, ...data }, ...notes])
    setEditId(null)
  }
  const remove = (id) => {
    setNotes(notes.filter((n) => n.id !== id))
    if (id === editId) setEditId(null)
  }
  const visible = notes.filter((n) =>
    (category === 'All' || n.category === category) &&
    `${n.title} ${n.body}`.toLowerCase().includes(query.toLowerCase()))

  return (
    <main>
      <h1>Notes App</h1>
      <NoteForm key={editId ?? 'new'} note={editing} onSave={saveNote} onCancel={() => setEditId(null)} />
      <SearchBar query={query} onQuery={setQuery} category={category} onCategory={setCategory} options={['All', ...categories]} />
      {visible.length === 0 ? <p>No notes to show.</p> : (
        <div className="grid">
          {visible.map((n) => <NoteCard key={n.id} note={n} onEdit={setEditId} onDelete={remove} />)}
        </div>
      )}
    </main>
  )
}
