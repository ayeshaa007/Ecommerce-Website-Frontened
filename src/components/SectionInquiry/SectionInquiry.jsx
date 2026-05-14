import React, { useState } from "react";
import "./SectionInquiry.css";

const SectionInquiry = () => {
  const [form, setForm] = useState({ item: "", details: "", qty: "", unit: "Pcs" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.item.trim()) return alert("Please enter an item name.");
    alert(`Inquiry sent for: ${form.item}`);
    setForm({ item: "", details: "", qty: "", unit: "Pcs" });
  };

  return (
    <div className="sectionInquiry">
      {/* LEFT */}
      <div className="inq-info">
        <h2>An easy way to send requests to all suppliers</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
      </div>

      {/* RIGHT FORM */}
      <div className="inq-form">
        <h3>Send quote to suppliers</h3>
        <input
          type="text"
          name="item"
          placeholder="What item you need?"
          value={form.item}
          onChange={handleChange}
        />
        <textarea
          name="details"
          placeholder="Type more details"
          value={form.details}
          onChange={handleChange}
        />
        <div className="inq-row">
          <input
            type="number"
            name="qty"
            placeholder="Quantity"
            value={form.qty}
            onChange={handleChange}
          />
          <select name="unit" value={form.unit} onChange={handleChange}>
            <option>Pcs</option>
            <option>Box</option>
            <option>Kg</option>
          </select>
        </div>
        <button onClick={handleSubmit}>Send inquiry</button>
      </div>
    </div>
  );
};

export default SectionInquiry;
