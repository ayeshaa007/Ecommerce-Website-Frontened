import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import products from "../../data/products";
import "./Products.css";

const BRANDS = ["Samsung", "Apple", "Huawei", "Poco", "Lenovo", "Canon"];
const FEATURES = ["Metallic", "Plastic cover", "8GB Ram", "Super power", "Large Memory"];
const CONDITIONS = ["Any", "Refurbished", "Brand new", "Old items"];
const RATINGS = [5, 4, 3, 2];

const ITEMS_PER_PAGE = 6;

const StarRating = ({ rating }) => {
  const stars = Math.round(rating / 2);
  return (
    <span className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= stars ? "#ff9017" : "#ddd" }}>★</span>
      ))}
    </span>
  );
};

const Products = () => {
  const { addToCart } = useCart();
  const [view, setView] = useState("list");
  const [page, setPage] = useState(1);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [condition, setCondition] = useState("Any");
  const [selectedRating, setSelectedRating] = useState(null);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedMin, setAppliedMin] = useState(null);
  const [appliedMax, setAppliedMax] = useState(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("Featured");

  // Active filter tags
  const activeTags = [
    ...selectedBrands,
    ...selectedFeatures,
  ];

  const toggleBrand = (b) =>
    setSelectedBrands(prev =>
      prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]
    );

  const toggleFeature = (f) =>
    setSelectedFeatures(prev =>
      prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]
    );

  const removeTag = (tag) => {
    setSelectedBrands(prev => prev.filter(x => x !== tag));
    setSelectedFeatures(prev => prev.filter(x => x !== tag));
  };

  const clearAll = () => {
    setSelectedBrands([]);
    setSelectedFeatures([]);
    setCondition("Any");
    setSelectedRating(null);
    setAppliedMin(null);
    setAppliedMax(null);
    setMinPrice("");
    setMaxPrice("");
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedBrands.length) list = list.filter(p => selectedBrands.includes(p.brand));
    if (condition !== "Any") list = list.filter(p => p.condition === condition);
    if (selectedRating) list = list.filter(p => Math.round(p.rating / 2) >= selectedRating);
    if (appliedMin !== null) list = list.filter(p => p.price >= appliedMin);
    if (appliedMax !== null) list = list.filter(p => p.price <= appliedMax);
    if (sortBy === "Price: Low to High") list.sort((a, b) => a.price - b.price);
    if (sortBy === "Price: High to Low") list.sort((a, b) => b.price - a.price);
    return list;
  }, [selectedBrands, condition, selectedRating, appliedMin, appliedMax, sortBy]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <div className="productsPage">
     <div className="breadcrumb">
  <Link to="/">Home</Link>
  <span> &gt; </span>

  <Link to="/products">Electronics</Link>
  <span> &gt; </span>

  <span className="current-page">Products</span>
</div>

      <div className="productsLayout">
        {/* SIDEBAR */}
        <div className="products-sidebar">
          {/* Category */}
          <div className="filter-block">
            <div className="filter-header"><h4>Category</h4><span>∧</span></div>
            <ul className="cat-list">
              {["Mobile accessory","Electronics","Smartphones","Modern tech"].map((c,i) => (
                <li key={i}>{c}</li>
              ))}
              <li className="see-all">See all</li>
            </ul>
          </div>

          {/* Brands */}
          <div className="filter-block">
            <div className="filter-header"><h4>Brands</h4><span>∧</span></div>
            {BRANDS.map(b => (
              <label key={b} className="filter-label">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(b)}
                  onChange={() => { toggleBrand(b); setPage(1); }}
                />
                {b}
              </label>
            ))}
            <span className="see-all">See all</span>
          </div>

          {/* Features */}
          <div className="filter-block">
            <div className="filter-header"><h4>Features</h4><span>∧</span></div>
            {FEATURES.map(f => (
              <label key={f} className="filter-label">
                <input
                  type="checkbox"
                  checked={selectedFeatures.includes(f)}
                  onChange={() => { toggleFeature(f); setPage(1); }}
                />
                {f}
              </label>
            ))}
            <span className="see-all">See all</span>
          </div>

          {/* Price */}
          <div className="filter-block">
            <div className="filter-header"><h4>Price range</h4><span>∧</span></div>
            <input type="range" min={0} max={2000} className="range-slider" readOnly />
            <div className="price-inputs">
              <div className="price-box">
                <span>Min</span>
                <input type="text" placeholder="0" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
              </div>
              <div className="price-box">
                <span>Max</span>
                <input type="text" placeholder="999999" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
              </div>
            </div>
            <button className="apply-btn" onClick={() => { setAppliedMin(minPrice ? Number(minPrice) : null); setAppliedMax(maxPrice ? Number(maxPrice) : null); setPage(1); }}>Apply</button>
          </div>

          {/* Condition */}
          <div className="filter-block">
            <div className="filter-header"><h4>Condition</h4><span>∧</span></div>
            {CONDITIONS.map(c => (
              <label key={c} className="filter-label">
                <input
                  type="radio"
                  name="condition"
                  checked={condition === c}
                  onChange={() => { setCondition(c); setPage(1); }}
                />
                {c}
              </label>
            ))}
          </div>

          {/* Ratings */}
          <div className="filter-block">
            <div className="filter-header"><h4>Ratings</h4><span>∧</span></div>
            {RATINGS.map(r => (
              <label key={r} className="filter-label rating-label">
                <input
                  type="checkbox"
                  checked={selectedRating === r}
                  onChange={() => { setSelectedRating(selectedRating === r ? null : r); setPage(1); }}
                />
                {"★".repeat(r)}{"☆".repeat(5-r)}
              </label>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div className="productsContent">
          {/* TOP BAR */}
          <div className="topBar">
            <p>{filtered.length.toLocaleString()} items in <b>Mobile accessory</b></p>
            <div className="topRight">
              <label className="verified-label">
                <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} />
                Verified only
              </label>
              <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
              <button className={`view-btn ${view === "grid" ? "view-active" : ""}`} onClick={() => setView("grid")}>⊞</button>
              <button className={`view-btn ${view === "list" ? "view-active" : ""}`} onClick={() => setView("list")}>≡</button>
            </div>
          </div>

          {/* ACTIVE FILTER TAGS */}
          {activeTags.length > 0 && (
            <div className="filter-tags">
              {activeTags.map(tag => (
                <span className="filter-tag" key={tag}>
                  {tag} <button onClick={() => removeTag(tag)}>✕</button>
                </span>
              ))}
              <button className="clear-all" onClick={clearAll}>Clear all filter</button>
            </div>
          )}

          {/* PRODUCTS */}
          {paginated.length === 0 ? (
            <div className="no-results">No products match your filters.</div>
          ) : (
            <div className={view === "grid" ? "grid-view" : "list-view"}>
              {paginated.map(product =>
                view === "grid" ? (
                  /* GRID CARD */
                  <div className="grid-card" key={product.id}>
                    <Link to={`/product/${product.id}`}>
                      <img src={product.image} alt={product.title} />
                    </Link>
                    <div className="grid-info">
                      <div className="grid-price">${product.price}.00</div>
                      <div className="grid-rating">
                        <StarRating rating={product.rating} />
                        <span>{product.rating}</span>
                      </div>
                      <p className="grid-title">{product.title}</p>
                      <button className="add-to-cart-btn" onClick={() => addToCart(product)}>Add to cart</button>
                    </div>
                    <button className="wishlist-btn">♡</button>
                  </div>
                ) : (
                  /* LIST CARD */
                  <div className="list-card" key={product.id}>
                    <Link to={`/product/${product.id}`} className="list-img-link">
                      <img src={product.image} alt={product.title} />
                    </Link>
                    <div className="list-details">
                      <h3>{product.title}</h3>
                      <div className="list-price">
                        <span className="price-new">${product.price}.00</span>
                        <span className="price-old">${product.oldPrice}.00</span>
                      </div>
                      <div className="list-meta">
                        <StarRating rating={product.rating} />
                        <span>{product.rating}</span>
                        <span className="dot">•</span>
                        <span>{product.orders} orders</span>
                        <span className="dot">•</span>
                        <span className="free-ship">{product.shipping}</span>
                      </div>
                      <p className="list-desc">{product.description}</p>
                      <div className="list-actions">
                        <Link to={`/product/${product.id}`} className="view-details-link">View details</Link>
                        <button className="add-cart-list" onClick={() => addToCart(product)}>Add to cart</button>
                      </div>
                    </div>
                    <button className="wishlist-btn">♡</button>
                  </div>
                )
              )}
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="pagination">
              <select className="show-select">
                <option>Show {ITEMS_PER_PAGE}</option>
              </select>
              <div className="page-nums">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>{"<"}</button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    className={page === i + 1 ? "page-active" : ""}
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>{">"}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
