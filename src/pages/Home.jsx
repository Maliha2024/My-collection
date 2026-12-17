import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <div>
      <h1>My Chattogram Restaurant Guide</h1>
      <p>My own favourite restaurants in Chattogram, picked for food, fun and ambience.</p>
      {/* The number comes from the data, never typed by hand */}
      <p className="big">{items.length} restaurants saved</p>
      <Link className="btn" to="/items">Browse the restaurants</Link>
    </div>
  );
}
