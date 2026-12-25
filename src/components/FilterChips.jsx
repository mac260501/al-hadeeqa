// Row of filter buttons with "All" first. Categories nothing belongs to are left out.
export default function FilterChips({ categories, items, active, onChange, style }) {
  const used = ["All", ...categories.filter((category) => items.some((item) => item.category === category))];
  return (
    <div role="group" aria-label="Filter by type" style={{ display: "flex", flexWrap: "wrap", gap: 10, ...style }}>
      {used.map((category) => (
        <button key={category} type="button" className="rf-filter" aria-pressed={category === active} onClick={() => onChange(category)}>
          {category}
        </button>
      ))}
    </div>
  );
}
