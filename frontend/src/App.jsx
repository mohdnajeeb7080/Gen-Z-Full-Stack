import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Products from "./components/Products.jsx";
import Collections from "./components/Collections.jsx";
import About from "./components/About.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import QuickView from "./components/QuickView.jsx";

export default function App() {
  // cart localStorage me save hota hai, to refresh karne par bhi bag nahi jaata
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("genz-cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [quickView, setQuickView] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("genz-cart", JSON.stringify(cart));
  }, [cart]);

  // toast 2 second baad apne aap chala jaata hai
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  function addToCart(product) {
    setCart((old) => {
      const found = old.find((i) => i.id === product.id);
      if (found) {
        return old.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...old, { ...product, qty: 1 }];
    });
    setToast("Added to your bag");
  }

  function changeQty(id, change) {
    setCart((old) =>
      old
        .map((i) => (i.id === id ? { ...i, qty: i.qty + change } : i))
        .filter((i) => i.qty > 0)
    );
  }

  function removeItem(id) {
    setCart((old) => old.filter((i) => i.id !== id));
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <>
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        search={search}
        setSearch={setSearch}
      />
      <Hero />
      <Products
        search={search}
        onAdd={addToCart}
        onQuickView={setQuickView}
      />
      <Collections />
      <About />
      <Newsletter showToast={setToast} />
      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        changeQty={changeQty}
        removeItem={removeItem}
        clearCart={() => setCart([])}
        showToast={setToast}
      />

      {quickView && (
        <QuickView
          product={quickView}
          onClose={() => setQuickView(null)}
          onAdd={(p) => {
            addToCart(p);
            setQuickView(null);
          }}
        />
      )}

      <div className={"toast" + (toast ? " show" : "")}>{toast}</div>
    </>
  );
}
