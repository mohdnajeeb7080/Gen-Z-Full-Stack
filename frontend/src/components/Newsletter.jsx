import { useState } from "react";
import { subscribe } from "../api.js";

export default function Newsletter({ showToast }) {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    try {
      const data = await subscribe(email);
      showToast(data.message);
      setEmail("");
    } catch (err) {
      showToast(err.message);
    }
    setSending(false);
  }

  return (
    <section className="newsletter">
      <p className="small-label">STAY IN THE LOOP</p>
      <h2>Get The Latest Drops First.</h2>
      <p>New collections, exclusive offers and style inspiration — straight to your inbox.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button className="btn btn-primary" disabled={sending}>
          {sending ? "Please wait..." : "Subscribe"}
        </button>
      </form>
      <small>No spam. Just good fashion.</small>
    </section>
  );
}
