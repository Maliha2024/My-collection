import { NavLink, Outlet } from "react-router-dom";

// The frame that stays on every page: navbar on top, footer at the bottom.
export default function Layout() {
  return (
    <div>
      <nav className="navbar">
        <span className="brand">My CTG Restaurants</span>
        <div className="links">
          {/* "end" means: only match "/" exactly, not every address */}
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/items">Restaurants</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
      </nav>

      <main className="page">
        {/* The current page is drawn here */}
        <Outlet />
      </main>

      <footer className="footer">My Collection · CSE-2340</footer>
    </div>
  );
}
