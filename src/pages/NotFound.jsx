import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div>
      <h1>404 · Page not found</h1>
      <p>There is nothing at this address.</p>
      <Link className="btn" to="/">Go home</Link>
    </div>
  );
}
