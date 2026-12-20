import { useEffect } from "react";

export default function QuickView({ product, onClose, onAdd }) {
  // Esc dabane par popup band ho jaye
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal-img">
          <img src={"/images/" + product.image} alt={product.name} onError={(e) => (e.target.style.opacity = 0)} />
        </div>
        <div className="modal-info">
          <p className="product-cat">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="modal-price">₹{product.price.toLocaleString("en-IN")}</p>
          <p className="modal-desc">{product.description}</p>
          <button className="btn btn-primary" onClick={() => onAdd(product)}>
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  );
}
