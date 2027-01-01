import { useState } from 'react'

export default function TaskForm({ task, onSave, onCancel }) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [due, setDue] = useState(task?.due ?? '')

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onSave({ title: title.trim(), due })
    setTitle('')
    setDue('')
  }

  return (
    <form onSubmit={submit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs doing?" />
      <input type="date" aria-label="Due date" value={due} onChange={(e) => setDue(e.target.value)} />
      <button className="primary">{task ? 'Save task' : 'Add task'}</button>
      {task && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  )
}
