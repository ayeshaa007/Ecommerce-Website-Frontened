import React from "react";
import { Link } from "react-router-dom";
import "./SectionMain.css";

const SectionMain = () => {
  const categories = [
    "Automobiles",
    "Clothes & wear",
    "Home interiors",
    "Computer & tech",
    "Tools, equipments",
    "Sports and outdoor",
    "Animal & pets",
    "Machinery tools",
    "More category",
  ];

  return (
    <div className="sectionMain">
      {/* LEFT MENU */}
      <div className="leftMain">
        <ul className="menu">
          {categories.map((cat, i) => (
            <li key={i} className={i === 0 ? "active-cat" : ""}>
              {cat}
            </li>
          ))}
        </ul>
      </div>

      {/* MIDDLE BANNER */}
      <div className="midMain">
        <div className="midContent">
          <h3>Latest trending</h3>
          <h1>Electronic items</h1>
          <button className="learn-btn">Learn more</button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="rightMain">
        <div className="block1">
          <div className="hiUser">
            <div className="avatar">👤</div>
            <p>Hi, user<br /><small>let's get started</small></p>
          </div>
          <Link to="/auth">
  <button className="joinBtn">
    Join now
  </button>
</Link>

<Link to="/auth">
  <button className="loginBtn">
    Log in
  </button>
</Link>
        </div>

        <div className="block2">
          <p>Get US $10 off<br />with a new supplier</p>
        </div>

        <div className="block3">
          <p>Send quotes with<br />supplier preferences</p>
        </div>
      </div>
    </div>
  );
};

export default SectionMain;
