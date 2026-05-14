import React from "react";
import { Link } from "react-router-dom";
import "./RecommendedItems.css";

const items = [
  { id: 1, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop", price: "$10.30", desc: "T-shirts with multiple colors, for men" },
  { id: 2, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&h=200&fit=crop", price: "$10.30", desc: "Jeans shorts for men blue color" },
  { id: 3, img: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=200&h=200&fit=crop", price: "$12.50", desc: "Brown winter coat medium size" },
  { id: 4, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop", price: "$34.00", desc: "Jeans bag for travel for men" },
  { id: 5, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&h=200&fit=crop", price: "$99.00", desc: "Leather wallet" },
  { id: 6, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop", price: "$9.99",  desc: "Canon camera black, 100x zoom" },
  { id: 7, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop", price: "$8.99",  desc: "Headset for gaming with mic" },
  { id: 8, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop", price: "$10.30", desc: "Smartwatch silver color modern" },
  { id: 9, img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200&h=200&fit=crop", price: "$10.30", desc: "Blue wallet for men leather" },
  { id: 10,img: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=200&h=200&fit=crop", price: "$80.95", desc: "Jeans bag for travel for men" },
];

const RecommendedItems = () => (
  <div className="recommended">
    <h3>Recommended items</h3>
    <div className="rec-grid">
      {items.map((item) => (
        <Link to={`/product/${item.id}`} className="rec-card" key={item.id}>
          <img src={item.img} alt={item.desc} />
          <p className="rec-price">{item.price}</p>
          <p className="rec-desc">{item.desc}</p>
        </Link>
      ))}
    </div>
  </div>
);

export default RecommendedItems;
