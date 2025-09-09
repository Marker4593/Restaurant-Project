export default function CategoryTabs({ categories, selectedId, onSelect }) {
  return (
    <div className="tabs">
      <button
        className={!selectedId ? "tab active" : "tab"}
        onClick={() => onSelect(null)}
      >
        ทั้งหมด
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          className={selectedId === c.id ? "tab active" : "tab"}
          onClick={() => onSelect(c.id)}
          title={c.name_en}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
