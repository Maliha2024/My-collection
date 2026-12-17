import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

export default function Items() {
  // The text typed in the search box lives HERE, in this page.
  const [search, setSearch] = useState("");

  // Worked out again on every render. Not stored in state.
  const text = search.toLowerCase();
  const visible = items.filter(
    (item) =>
      item.name.toLowerCase().includes(text) ||
      item.area.toLowerCase().includes(text) ||
      item.category.toLowerCase().includes(text)
  );

  return (
    <div>
      <h1>All restaurants</h1>

      <input
        type="search"
        aria-label="Search restaurants"
        placeholder="Search by name, area or category..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p className="muted">Showing {visible.length} of {items.length}</p>

      {visible.length === 0 ? (
        <p className="empty">Nothing found. Try another word.</p>
      ) : (
        <div className="grid">
          {visible.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
