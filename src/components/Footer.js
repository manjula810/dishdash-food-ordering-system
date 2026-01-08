// src/components/Footer.js

import { Link, useLocation } from "react-router-dom";
import { useFoodCart } from "./useFoodCart";
export default function Footer() {
  const location = useLocation();
  const { totalItems } = useFoodCart();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="footer">
      <div className="footer-nav-menu">
        <Link to="/" className={`footer-menu ${isActive("/") ? "active" : ""}`}>
          <span className="icon-footer">
            <i className="fa-solid fa-house"></i>
          </span>
          <span className="footer-icon-name">Home</span>
        </Link>

        <Link
          to="/menu"
          className={`footer-menu ${isActive("/menu") ? "active" : ""}`}
        >
          <span className="icon-footer">
            <i className="fa-solid fa-utensils"></i>
          </span>
          <span className="footer-icon-name">Menu</span>
        </Link>

        <Link
          to="/cart"
          className={`footer-menu ${isActive("/cart") ? "active" : ""}`}
        >
          <span className="icon-footer">
            <i className="fa-solid fa-cart-shopping"></i>
            {totalItems > 0 && (
              <span className="cart-count-badge">{totalItems}</span>
            )}
          </span>
          <span className="footer-icon-name">Cart</span>
        </Link>

        <Link
          to="/wishlist"
          className={`footer-menu ${isActive("/wishlist") ? "active" : ""}`}
        >
          <span className="icon-footer">
            <i className="fa-solid fa-heart"></i>
          </span>
          <span className="footer-icon-name">Wishlist</span>
        </Link>
      </div>
    </div>
  );
}
