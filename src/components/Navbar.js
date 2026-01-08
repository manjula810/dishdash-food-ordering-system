import { Link, useLocation } from "react-router-dom";

// ... inside your navbar component (e.g., Header or AppNavbar)
export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <p className="app-title">DishDash</p>
      <div className="input-cont">
        <i className="fa-solid fa-magnifying-glass"></i>
        <input type="text" placeholder="search" />
      </div>

      <ul className="desktop-menu">
        <li>
          <Link
            to="/"
            className={`nav-link ${isActive("/") ? "active" : ""}`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/menu"
            className={`nav-link ${isActive("/menu") ? "active" : ""}`}
          >
            Menu
          </Link>
        </li>
        <li>
          <Link
            to="/cart"
            className={`nav-link ${isActive("/cart") ? "active" : ""}`}
          >
            Cart
          </Link>
        </li>
        <li>
          <Link
            to="/wishlist"
            className={`nav-link ${isActive("/wishlist") ? "active" : ""}`}
          >
            Wishlist
          </Link>
        </li>
      </ul>
    </nav>
  );
}