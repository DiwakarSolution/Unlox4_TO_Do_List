export default function FilterBar({ current, onChange }) {
  return (
    <div className="bar">
      {['All', 'Completed', 'Pending'].map((name) => (
        <button key={name} className={current === name ? 'active' : ''} onClick={() => onChange(name)}>{name}</button>
      ))}
    </div>
  )
}
