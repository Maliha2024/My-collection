import { useParams, useNavigate } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetail() {
  const { id } = useParams(); // always TEXT, like "3"
  const navigate = useNavigate();

  // Number(id) because "3" === 3 is false
  const item = items.find((i) => i.id === Number(id));

  // Bad id, like /items/999: show a message instead of crashing
  if (!item) {
    return (
      <div>
        <h1>Restaurant not found</h1>
        <p>No restaurant has the id "{id}".</p>
        <button className="btn" onClick={() => navigate("/items")}>
          Back to the list
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>{item.name}</h1>
      <img className="detail-img" src={item.image} alt={item.name} />
      <table className="detail">
        <tbody>
          <tr><td>ID</td><td>{item.id}</td></tr>
          <tr><td>Best for</td><td>{item.category}</td></tr>
          <tr><td>Area</td><td>{item.area}</td></tr>
          <tr><td>Rating</td><td>{item.rating} / 5</td></tr>
          <tr><td>Note</td><td>{item.note}</td></tr>
        </tbody>
      </table>
      <button className="btn" onClick={() => navigate("/items")}>
        Back to the list
      </button>
    </div>
  );
}
