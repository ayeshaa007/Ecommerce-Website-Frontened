import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import DE from "../../assets/flags/DE.png"

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="nav-left">
        <ul>
          <li className="menu-icon">
            <Link to="/products">☰ All category</Link>
          </li>
          <li>Hot offers</li>
          <li>Gift boxes</li>
          <li>Projects</li>
          <li>Menu item</li>
          <li>
            <select className="help-select">
              <option>Help ▾</option>
            </select>
          </li>
        </ul>
      </div>
      <div className="nav-right">
        <select className="language-select">
          <option>English, USD ▾</option>
        </select>
        <div className="ship-to">
          <span>Ship to</span>
          <span className="flag"><img src={DE} /></span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
