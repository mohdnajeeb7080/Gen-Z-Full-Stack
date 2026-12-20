export default function ProductCard({ product, onAdd, onQuickView }) {
  return (
    <div className="product-card">
      <div className="product-img">
        <img
          src={"/images/" + product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => (e.target.style.opacity = 0)}
        />
        {product.badge && <span className="badge">{product.badge}</span>}
        <button className="quick-btn" onClick={() => onQuickView(product)}>
          Quick View
        </button>
      </div>
      <div className="product-info">
        <p className="product-cat">{product.category}</p>
        <h3>{product.name}</h3>
        <div className="product-bottom">
          <b>₹{product.price.toLocaleString("en-IN")}</b>
          <button className="add-btn" onClick={() => onAdd(product)} aria-label={"Add " + product.name}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}
