export default function SearchBar({ query, onQuery, category, onCategory, options }) {
  return (
    <div className="bar">
      <input value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Search notes" />
      <select value={category} onChange={(e) => onCategory(e.target.value)} aria-label="Filter by category">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}
