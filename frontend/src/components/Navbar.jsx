import { useState } from "react";

export default function Navbar({ cartCount, onCartClick, search, setSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  function goTo() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <a href="#home" className="logo">
        <span className="logo-box">GZ</span>
        <span className="logo-text">
          <b>The GenZ</b> SHORE
        </span>
      </a>

      <nav className={"nav-links" + (menuOpen ? " open" : "")}>
        <a href="#home" onClick={goTo}>Home</a>
        <a href="#products" onClick={goTo}>Shop</a>
        <a href="#collections" onClick={goTo}>Collections</a>
        <a href="#about" onClick={goTo}>About</a>
        <a href="#contact" onClick={goTo}>Contact</a>
      </nav>

      <div className="nav-actions">
        <button className="icon-btn" onClick={() => setShowSearch(!showSearch)} aria-label="Search">
          &#128269;
        </button>
        <button className="icon-btn cart-btn" onClick={onCartClick} aria-label="Open bag">
          &#128717;
          <span className="cart-count">{cartCount}</span>
        </button>
        <button className="icon-btn menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {showSearch && (
        <div className="search-bar">
          <input
            type="text"
            autoFocus
            placeholder="Search the shore: shirts, pants, perfume, shoes, jacket"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              // search karte hi products section par le jao
              document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
      )}
    </header>
  );
}
