import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cartItems, savedItems, removeFromCart, updateQty, subtotal, discount, tax, total } = useCart();
  const [coupon, setCoupon] = useState("");
  const navigate = useNavigate();

  return (
    <div className="cartPage">
      <h2 className="cart-title">My cart ({cartItems.length})</h2>

      <div className="cartLayout">
        {/* LEFT — ITEMS */}
        <div className="cartLeft">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty.</p>
              <Link to="/products" className="back-shop">Browse products</Link>
            </div>
          ) : (
            <>
              {cartItems.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <p className="cart-item-meta">
                      Size: {item.size}, &nbsp; Color: {item.color}, &nbsp; Material: {item.material}
                    </p>
                    <p className="cart-item-seller">Seller: {item.seller}</p>
                    <div className="cart-item-btns">
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                      <button className="save-btn">Save for later</button>
                    </div>
                  </div>
                  <div className="cart-item-right">
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    <select
                      className="qty-select"
                      value={item.qty}
                      onChange={e => updateQty(item.id, Number(e.target.value))}
                    >
                      {[1,2,3,4,5,6,7,8,9,10].map(n => (
                        <option key={n} value={n}>Qty: {n}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}

              {/* BOTTOM ACTIONS */}
              <div className="cart-bottom">
                <Link to="/products" className="back-shop-btn">← Back to shop</Link>
                <button className="remove-all-btn" onClick={() => cartItems.forEach(i => removeFromCart(i.id))}>
                  Remove all
                </button>
              </div>
            </>
          )}

          {/* TRUST BADGES */}
          <div className="trust-badges">
            <div className="badge"><span>🔒</span><div><strong>Secure payment</strong><p>Have you ever finally just</p></div></div>
            <div className="badge"><span>💬</span><div><strong>Customer support</strong><p>Have you ever finally just</p></div></div>
            <div className="badge"><span>🚚</span><div><strong>Free delivery</strong><p>Have you ever finally just</p></div></div>
          </div>
        </div>

        {/* RIGHT — ORDER SUMMARY */}
        <div className="cartRight">
          {/* COUPON */}
          <div className="coupon-box">
            <p className="coupon-title">Have a coupon?</p>
            <div className="coupon-row">
              <input
                type="text"
                placeholder="Add coupon"
                value={coupon}
                onChange={e => setCoupon(e.target.value)}
              />
              <button>Apply</button>
            </div>
          </div>

          {/* SUMMARY */}
          <div className="summary-box">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Discount:</span>
              <span className="discount-val">- ${discount.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span className="tax-val">+ ${tax.toFixed(2)}</span>
            </div>
            <hr />
            <div className="summary-total">
              <span>Total:</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <button className="checkout-btn" onClick={() => alert("Proceeding to checkout...")}>
              Checkout
            </button>

            {/* PAYMENT ICONS */}
            <div className="payment-icons">
              <span className="pay-icon amex">AMEX</span>
              <span className="pay-icon master">●●</span>
              <span className="pay-icon paypal">P</span>
              <span className="pay-icon visa">VISA</span>
              <span className="pay-icon apple">⌘Pay</span>
            </div>
          </div>
        </div>
      </div>

      {/* SAVED FOR LATER */}
      {savedItems.length > 0 && (
        <div className="saved-section">
          <h3>Saved for later</h3>
          <div className="saved-grid">
            {savedItems.map(item => (
              <div className="saved-card" key={item.id}>
                <img src={item.image} alt={item.title} />
                <p className="saved-price">${item.price.toFixed(2)}</p>
                <p className="saved-title">{item.title}</p>
                <button className="move-to-cart">🛒 Move to cart</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DISCOUNT BANNER */}
      <div className="cart-banner">
        <div>
          <h2>Super discount on more than 100 USD</h2>
          <p>Have you ever finally just write dummy info</p>
        </div>
        <Link to="/products" className="shop-now-btn">Shop now</Link>
      </div>
    </div>
  );
};

export default Cart;
