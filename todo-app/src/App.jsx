import { useState } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import TaskForm from './components/TaskForm'
import TaskItem from './components/TaskItem'
import FilterBar from './components/FilterBar'

export default function App() {
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [filter, setFilter] = useState('All')
  const [editId, setEditId] = useState(null)
  const editing = tasks.find((t) => t.id === editId)

  const saveTask = (data) => {
    setTasks(editing
      ? tasks.map((t) => (t.id === editId ? { ...t, ...data } : t))
      : [...tasks, { id: Date.now(), done: false, ...data }])
    setEditId(null)
  }
  const toggle = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  const remove = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
    if (id === editId) setEditId(null)
  }
  const visible = tasks.filter((t) => filter === 'All' || t.done === (filter === 'Completed'))
  const pending = tasks.filter((t) => !t.done).length

  return (
    <main>
      <h1>To-Do App</h1>
      <p>{`${pending} pending, ${tasks.length - pending} completed`}</p>
      <TaskForm key={editId ?? 'new'} task={editing} onSave={saveTask} onCancel={() => setEditId(null)} />
      <FilterBar current={filter} onChange={setFilter} />
      {visible.length === 0 ? <p>No tasks here. Add one above.</p> : (
        <ul>
          {visible.map((t) => (
            <TaskItem key={t.id} task={t} onToggle={toggle} onEdit={setEditId} onDelete={remove} />
          ))}
        </ul>
      )}
    </main>
  )
}
