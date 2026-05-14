import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Header.css";

const Header = () => {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <div className="header">
      <Link to="/" className="logo-link">
        <div className="logo-icon">🛍</div>
        <span className="logo-text">Brand</span>
      </Link>

      <div className="search-form">
        <input type="text" placeholder="Search" className="search-bar" />
        <select className="category-select">
          <option>All category</option>
          <option>Electronics</option>
          <option>Smartphones</option>
          <option>Clothing</option>
          <option>Home</option>
        </select>
        <button className="search-btn">Search</button>
      </div>

      <div className="actions">
        <div className="action-item">
          <span className="action-icon">👤</span>
          <span className="action-label">Profile</span>
        </div>
        <div className="action-item">
          <span className="action-icon">💬</span>
          <span className="action-label">Message</span>
        </div>
        <div className="action-item">
          <span className="action-icon">📋</span>
          <span className="action-label">Orders</span>
        </div>
        <div className="action-item" onClick={() => navigate("/cart")} style={{cursor:"pointer"}}>
          <div className="cart-icon-wrap">
            <span className="action-icon">🛒</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </div>
          <span className="action-label">My cart</span>
        </div>
      </div>
    </div>
  );
};

export default Header;
