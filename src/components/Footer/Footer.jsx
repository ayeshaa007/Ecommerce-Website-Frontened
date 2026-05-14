import React from "react";
import "./Footer.css";

import fb from "../../assets/Logo/fb.png";
import insta from "../../assets/Logo/insta.png";
import linkedin from "../../assets/Logo/linkedin.png";
import twitter from "../../assets/Logo/twitter.png";
import youtube from "../../assets/Logo/youtube.png";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="logo-icon-sm">🛍</div>
            <span className="logo-text-sm">Brand</span>
          </div>
          <p>Best information about the company goes here but now lorem ipsum is</p>
          <div className="socials">
            <span className="social-icon"><img src={fb} alt="" /></span>
            <span className="social-icon"><img src={insta} alt="" /></span>
            <span className="social-icon"><img src={linkedin} alt="" /></span>
            <span className="social-icon"><img src={twitter} alt="" /></span>
            <span className="social-icon"><img src={youtube} alt="" /></span>
          </div>
        </div>

        <div className="footer-links">
          <div>
            <h4>About</h4>
            <p>About Us</p>
            <p>Find store</p>
            <p>Categories</p>
            <p>Blogs</p>
          </div>
          <div>
            <h4>Partnership</h4>
            <p>About Us</p>
            <p>Find store</p>
            <p>Categories</p>
            <p>Blogs</p>
          </div>
          <div>
            <h4>Information</h4>
            <p>Help Center</p>
            <p>Money Refund</p>
            <p>Shipping</p>
            <p>Contact us</p>
          </div>
          <div>
            <h4>For users</h4>
            <p>Login</p>
            <p>Register</p>
            <p>Settings</p>
            <p>My Orders</p>
          </div>
        </div>

        <div className="footer-app">
          <h4>Get app</h4>
          <div className="app-btn">
            <span>🍎</span>
            <div>
              <small>Download on the</small>
              <p>App Store</p>
            </div>
          </div>
          <div className="app-btn">
            <span>▶</span>
            <div>
              <small>GET IT ON</small>
              <p>Google Play</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2023 Ecommerce.</p>
        <p>🇺🇸 English ▾</p>
      </div>
    </div>
  );
};

export default Footer;
