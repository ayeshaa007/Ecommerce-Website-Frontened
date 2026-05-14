import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import products from "../../data/products";
import "./ProductDetail.css";

const TABS = ["Description", "Reviews", "Shipping", "About seller"];

const relatedProducts = products.slice(0, 6);

const likeProducts = [
  { img: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=80&h=80&fit=crop", title: "Men Blazers Sets", price: "$7.00 - $99.50" },
  { img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=80&h=80&fit=crop", title: "Men Shirt Sleeve Polo Contrast", price: "$7.00 - $99.50" },
  { img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop", title: "Apple Watch Series Space Gray", price: "$7.00 - $99.50" },
  { img: "https://images.unsplash.com/photo-1556906781-9a414e2a7735?w=80&h=80&fit=crop", title: "Basketball Crew Socks Long", price: "$7.00 - $99.50" },
  { img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=80&h=80&fit=crop", title: "New Summer Men's castrol T-Shirts", price: "$7.00 - $99.50" },
];

const specs = [
  { label: "Price:",        value: "Negotiable" },
  { label: "Type:",         value: "Classic shoes" },
  { label: "Material:",     value: "Plastic material" },
  { label: "Design:",       value: "Modern nice" },
  { label: "Customization:",value: "Customized logo and design custom packages" },
  { label: "Protection:",   value: "Refund Policy" },
  { label: "Warranty:",     value: "2 years full warranty" },
];

const tableSpecs = [
  { label: "Model",       value: "#8786867" },
  { label: "Style",       value: "Classic style" },
  { label: "Certificate", value: "ISO-898921212" },
  { label: "Size",        value: "34mm x 450mm x 19mm" },
  { label: "Memory",      value: "36GB RAM" },
];

const features = [
  "Some great feature name here",
  "Lorem ipsum dolor sit amet, consectetur",
  "Duis aute irure dolor in reprehenderit",
  "Some great feature name here",
];

const StarRating = ({ n }) => (
  <span className="star-row">
    {[1,2,3,4,5].map(i => <span key={i} style={{ color: i <= n ? "#ff9017" : "#ddd" }}>★</span>)}
  </span>
);

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === Number(id));
  const [activeTab, setActiveTab] = useState("Description");
  const [mainImg, setMainImg] = useState(null);

  if (!product) return (
    <div className="not-found">
      <h2>Product not found</h2>
      <Link to="/products">Back to products</Link>
    </div>
  );

  const thumbs = [product.image, ...relatedProducts.slice(0,4).map(p => p.image)];
  const displayImg = mainImg || product.image;

  return (
    <div className="productDetailPage">
      {/* BREADCRUMB */}
      <div className="breadcrumb">
  <Link to="/">Home</Link>
  <span> &gt; </span>

  <Link to="/products">Electronics</Link>
  <span> &gt; </span>

  <span className="current-page">Products</span>
</div>

      {/* TOP SECTION */}
      <div className="detailTop">
        {/* LEFT - IMAGES */}
        <div className="detailImages">
          <div className="mainImage">
            <img src={displayImg} alt={product.title} />
          </div>
          <div className="thumbnailRow">
            {thumbs.map((t, i) => (
              <img
                key={i}
                src={t}
                alt=""
                className={displayImg === t ? "thumb-active" : ""}
                onClick={() => setMainImg(t)}
              />
            ))}
          </div>
        </div>

        {/* CENTER - INFO */}
        <div className="detailInfo">
          <p className="in-stock">✔ In stock</p>
          <h2 className="prod-title">{product.title}</h2>
          <div className="rating-row">
            <StarRating n={Math.round(product.rating / 2)} />
            <span className="rating-num">{product.rating}</span>
            <span className="sep">•</span>
            <span>32 reviews</span>
            <span className="sep">•</span>
            <span>{product.orders} sold</span>
          </div>

          {/* PRICE BOX */}
          <div className="priceBox">
            <div className="price-tier active-tier">
              <h3>${product.price}.00</h3>
              <p>50-100 pcs</p>
            </div>
            <div className="price-tier">
              <h3>$90.00</h3>
              <p>100-700 pcs</p>
            </div>
            <div className="price-tier">
              <h3>$78.00</h3>
              <p>700+ pcs</p>
            </div>
          </div>

          {/* SPECS TABLE */}
          <div className="specsTable">
            {specs.map((s, i) => (
              <div className="spec-row" key={i}>
                <span className="spec-label">{s.label}</span>
                <span className="spec-val">{s.value}</span>
              </div>
            ))}
          </div>

          {/* ADD TO CART */}
          <div className="detail-actions">
            <button className="send-inq-btn" onClick={() => addToCart(product)}>
              🛒 Add to cart
            </button>
            <button className="chat-btn">💬 Chat with supplier</button>
          </div>
        </div>

        {/* RIGHT - SUPPLIER */}
        <div className="supplierCard">
          <div className="supplier-top">
            <div className="supplier-logo">R</div>
            <div>
              <h4>Supplier</h4>
              <p>Guanjoi Trading LLC</p>
            </div>
          </div>
          <hr />
          <p className="supplier-detail">🇩🇪 Germany, Berlin</p>
          <p className="supplier-detail">✔ Verified Seller</p>
          <p className="supplier-detail">🌐 Worldwide shipping</p>
          <button className="inquiry-btn" onClick={() => addToCart(product)}>Send inquiry</button>
          <button className="profile-btn">Seller's profile</button>
          <p className="save-later">♡ Save for later</p>
        </div>
      </div>

      {/* DESCRIPTION SECTION */}
      <div className="descriptionSection">
        {/* LEFT */}
        <div className="descriptionLeft">
          <div className="tabs">
            {TABS.map(tab => (
              <button
                key={tab}
                className={activeTab === tab ? "tab-btn active-tab" : "tab-btn"}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="desc-content">
            {activeTab === "Description" && (
              <>
                <p>{product.description}</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                <table className="spec-table">
                  <tbody>
                    {tableSpecs.map((s, i) => (
                      <tr key={i}>
                        <td className="spec-table-label">{s.label}</td>
                        <td>{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <ul className="feature-list">
                  {features.map((f, i) => <li key={i}>✓ {f}</li>)}
                </ul>
              </>
            )}
            {activeTab !== "Description" && (
              <p>No {activeTab.toLowerCase()} information available yet.</p>
            )}
          </div>
        </div>

        {/* RIGHT - YOU MAY LIKE */}
        <div className="youMayLike">
          <h3>You may like</h3>
          {likeProducts.map((item, i) => (
            <div className="like-item" key={i}>
              <img src={item.img} alt={item.title} />
              <div>
                <p className="like-title">{item.title}</p>
                <span className="like-price">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="relatedSection">
        <h3>Related products</h3>
        <div className="relatedGrid">
          {relatedProducts.map(p => (
            <Link to={`/product/${p.id}`} className="related-card" key={p.id}>
              <img src={p.image} alt={p.title} />
              <p className="related-title">{p.title}</p>
              <span className="related-price">${p.price}.00</span>
            </Link>
          ))}
        </div>
      </div>

      {/* DISCOUNT BANNER */}
      <div className="discountBanner">
        <div>
          <h2>Super discount on more than 100 USD</h2>
          <p>Have you ever finally just write dummy info</p>
        </div>
        <Link to="/products" className="shop-now-btn">Shop now</Link>
      </div>
    </div>
  );
};

export default ProductDetail;
