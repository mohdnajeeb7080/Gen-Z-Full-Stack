import { useState } from "react";
import { placeOrder } from "../api.js";

export default function CartDrawer({ open, onClose, cart, changeQty, removeItem, clearCart, showToast }) {
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState("");

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleOrder(e) {
    e.preventDefault();
    setPlacing(true);
    try {
      const items = cart.map((i) => ({ id: i.id, qty: i.qty }));
      const data = await placeOrder(items, form);
      setOrderId(data.orderId);
      clearCart();
      setCheckout(false);
      setForm({ name: "", phone: "", address: "" });
    } catch (err) {
      showToast(err.message);
    }
    setPlacing(false);
  }

  function closeAll() {
    setCheckout(false);
    setOrderId("");
    onClose();
  }

  return (
    <>
      <div className={"drawer-overlay" + (open ? " show" : "")} onClick={closeAll}></div>
      <aside className={"drawer" + (open ? " open" : "")}>
        <div className="drawer-head">
          <div>
            <p className="small-label">YOUR BAG</p>
            <h3>Shopping Cart</h3>
          </div>
          <button className="close-btn static" onClick={closeAll} aria-label="Close bag">✕</button>
        </div>

        <div className="drawer-body">
          {orderId ? (
            <div className="empty">
              <h4>Order placed!</h4>
              <p>Your order id is <b>{orderId}</b>. Thank you for shopping with us.</p>
              <button className="btn btn-primary" onClick={closeAll}>Continue Shopping</button>
            </div>
          ) : checkout ? (
            <form className="checkout-form" onSubmit={handleOrder}>
              <label>Full name</label>
              <input name="name" value={form.name} onChange={handleChange} required />
              <label>Phone number</label>
              <input name="phone" value={form.phone} onChange={handleChange} maxLength={10} required />
              <label>Delivery address</label>
              <textarea name="address" rows="3" value={form.address} onChange={handleChange} required></textarea>
              <button className="btn btn-primary" disabled={placing}>
                {placing ? "Placing order..." : "Place Order · ₹" + subtotal.toLocaleString("en-IN")}
              </button>
              <button type="button" className="link-btn" onClick={() => setCheckout(false)}>
                Back to bag
              </button>
            </form>
          ) : cart.length === 0 ? (
            <div className="empty">
              <h4>Your bag is empty</h4>
              <p>Add something you love.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={"/images/" + item.image} alt={item.name} onError={(e) => (e.target.style.opacity = 0)} />
                <div className="cart-info">
                  <h4>{item.name}</h4>
                  <p>₹{item.price.toLocaleString("en-IN")}</p>
                  <div className="qty">
                    <button onClick={() => changeQty(item.id, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            ))
          )}
        </div>

        {!checkout && !orderId && (
          <div className="drawer-foot">
            <div className="subtotal">
              <span>Subtotal</span>
              <b>₹{subtotal.toLocaleString("en-IN")}</b>
            </div>
            <button className="btn btn-primary full" disabled={cart.length === 0} onClick={() => setCheckout(true)}>
              Proceed to Checkout
            </button>
            <small>Taxes and shipping calculated at checkout.</small>
          </div>
        )}
      </aside>
    </>
  );
}
