import { Link } from "react-router-dom";

// Gets ONE item as a prop and draws one card.
// data-category lets the CSS give each category its own colour.
export default function ItemCard({ item }) {
  return (
    <div className="card" data-category={item.category}>
      <img className="card-img" src={item.image} alt={item.name} loading="lazy" />
      <span className="tag">{item.category}</span>
      <h3>{item.name}</h3>
      <p className="muted">{item.area}</p>
      <p>Rating: {item.rating} / 5</p>
      <Link className="btn" to={`/items/${item.id}`}>View details</Link>
    </div>
  );
}
