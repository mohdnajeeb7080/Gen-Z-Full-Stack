export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="small-label">NEW SEASON 2026</p>
        <h1>WHERE EVERY TREND FINDS ITS SHORE.</h1>
        <p className="hero-text">
          Discover modern fashion designed for the generation that creates its own style.
        </p>
        <div className="hero-buttons">
          <a href="#products" className="btn btn-primary">Explore Collection</a>
          <a href="#collections" className="btn btn-outline">View Lookbook</a>
        </div>
        <div className="stats">
          <div><b>500+</b><span>Styles</span></div>
          <div><b>10K+</b><span>Customers</span></div>
          <div><b>4.9/5</b><span>Rating</span></div>
        </div>
      </div>
    </section>
  );
}
