import { useEffect, useState } from "react";
import { getProducts } from "../api.js";
import ProductCard from "./ProductCard.jsx";

const categories = ["All", "Fashion", "Accessories", "Lifestyle"];

export default function Products({ search, onAdd, onQuickView }) {
  const [category, setCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // jab bhi category ya search badle, backend se naya data mangao
  useEffect(() => {
    setLoading(true);
    setError("");
    getProducts(category, search)
      .then((data) => setProducts(data))
      .catch(() => setError("Could not load products. Is the backend running?"))
      .finally(() => setLoading(false));
  }, [category, search]);

  return (
    <section className="section" id="products">
      <div className="section-head">
        <p className="small-label">CURATED FOR YOU</p>
        <h2>Explore Our Collection</h2>
        <p>Everything you need to build a look that feels completely yours.</p>
      </div>

      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            className={"filter-btn" + (category === c ? " active" : "")}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {loading && <p className="message">Loading products...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && products.length === 0 && (
        <p className="message">No products found. Try a different search.</p>
      )}

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} onQuickView={onQuickView} />
        ))}
      </div>
    </section>
  );
}
