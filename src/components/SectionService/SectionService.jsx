import React from "react";
import "./SectionService.css";

const services = [
  {
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=300&h=180&fit=crop",
    icon: "🏭",
    desc: "Source from Industry Hubs",
  },
  {
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=180&fit=crop",
    icon: "✏️",
    desc: "Customize Your Products",
  },
  {
    img: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=300&h=180&fit=crop",
    icon: "🚚",
    desc: "Fast, reliable shipping by ocean or air",
  },
  {
    img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=300&h=180&fit=crop",
    icon: "🔍",
    desc: "Product monitoring and inspection",
  },
];

const SectionService = () => (
  <div className="sectionService">
    <h3>Our Extra Services</h3>
    <div className="service-grid">
      {services.map((s, i) => (
        <div className="service-card" key={i}>
          <div className="service-img-wrap">
            <img src={s.img} alt={s.desc} />
            <div className="service-icon-circle">{s.icon}</div>
          </div>
          <p className="service-desc">{s.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export default SectionService;
