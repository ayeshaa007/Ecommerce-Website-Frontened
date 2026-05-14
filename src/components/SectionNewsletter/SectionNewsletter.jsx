import React, { useState } from "react";
import "./SectionNewsletter.css";

const SectionNewsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (!email.includes("@")) return alert("Please enter a valid email.");
    alert(`Subscribed: ${email}`);
    setEmail("");
  };

  return (
    <div className="newsletter">
      <h3>Subscribe on our newsletter</h3>
      <p>Get daily news on upcoming offers from many suppliers all over the world</p>
      <div className="newsletter-input">
        <span className="mail-icon">✉️</span>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
        />
        <button onClick={handleSubscribe}>Subscribe</button>
      </div>
    </div>
  );
};

export default SectionNewsletter;
