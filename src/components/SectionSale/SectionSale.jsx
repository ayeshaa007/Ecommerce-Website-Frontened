import React, { useState, useEffect } from "react";
import "./SectionSale.css";

const SALE_ITEMS = [
  {
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&h=120&fit=crop",
    name: "Smart watches",
    discount: "-25%",
  },
  {
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=120&h=120&fit=crop",
    name: "Laptops",
    discount: "-15%",
  },
  {
    img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=120&h=120&fit=crop",
    name: "GoPro cameras",
    discount: "-40%",
  },
  {
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&h=120&fit=crop",
    name: "Headphones",
    discount: "-25%",
  },
  {
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=120&h=120&fit=crop",
    name: "Canon cameras",
    discount: "-25%",
  },
];

const SectionSale = () => {
  const [time, setTime] = useState({ days: 4, hours: 13, mins: 34, secs: 56 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        let { days, hours, mins, secs } = prev;
        secs--;
        if (secs < 0) { secs = 59; mins--; }
        if (mins < 0) { mins = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) return { days: 0, hours: 0, mins: 0, secs: 0 };
        return { days, hours, mins, secs };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="sectionSale">
      {/* LEFT */}
      <div className="ssleft">
        <p className="sale-title">Deals and offers</p>
        <p className="sale-subtitle">Hygiene equipments</p>
        <div className="timer">
          {[
            { val: pad(time.days), label: "Days" },
            { val: pad(time.hours), label: "Hour" },
            { val: pad(time.mins), label: "Min" },
            { val: pad(time.secs), label: "Sec" },
          ].map((t, i) => (
            <div className="time-box" key={i}>
              <span className="time-num">{t.val}</span>
              <small>{t.label}</small>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="ssright">
        {SALE_ITEMS.map((item, i) => (
          <div className={`sale-card ${i === 0 ? "sale-active" : ""}`} key={i}>
            <img src={item.img} alt={item.name} />
            <p>{item.name}</p>
            <span className="disc-tag">{item.discount}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionSale;
