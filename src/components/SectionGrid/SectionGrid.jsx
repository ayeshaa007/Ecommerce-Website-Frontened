import React from "react";
import "./SectionGrid.css";

const SectionGrid = ({ title, bgImage, items }) => {

  return (

    <div className="sectionGrid">

      {/* ================================================= */}
      {/* 🔹 LEFT SIDE */}
      {/* ================================================= */}

      <div
        className="gridLeft"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >

        <div className="gridOverlay">

          <h3>{title}</h3>

          <button className="source-btn">
            Source now
          </button>

        </div>

      </div>

      {/* ================================================= */}
      {/* 🔹 RIGHT SIDE */}
      {/* ================================================= */}

      <div className="gridRight">

        {items.map((item, i) => (

          <div className="gridItem" key={i}>

            {/* TEXT */}
            <div>

              <p className="item-name">
                {item.name}
              </p>

              <span className="item-price">
                {item.price}
              </span>

            </div>

            {/* IMAGE */}
            <img
              src={item.img}
              alt={item.name}
            />

          </div>

        ))}

      </div>

    </div>

  );
};

export default SectionGrid;