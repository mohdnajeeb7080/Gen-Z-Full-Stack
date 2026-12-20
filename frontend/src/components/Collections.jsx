const collections = [
  { title: "Shirts", tag: "Everyday Essentials", text: "Premium cotton shirts built for effortless everyday style.", image: "shirt1.jpg" },
  { title: "Korean Pants", tag: "Modern Fit", text: "Relaxed silhouettes with a clean, contemporary aesthetic.", image: "Korean pant.jpg" },
  { title: "Jackets", tag: "Outerwear", text: "Layer up with statement pieces designed to elevate your look.", image: "jack.jpg" },
  { title: "Hoodies", tag: "Street Culture", text: "Comfortable layers for your everyday streetwear rotation.", image: "hoodies.jpg" },
  { title: "Perfumes", tag: "Signature Scents", text: "Fragrances created to make every entrance unforgettable.", image: "perfume 2.jpg" }
];

export default function Collections() {
  return (
    <>
      <section className="edit-banner">
        <img src="/images/interface.png" alt="GenZ Shore fashion" onError={(e) => (e.target.style.opacity = 0)} />
        <div className="edit-text">
          <p className="small-label">THE SHORE EDIT</p>
          <h2>Dress Like You Mean It.</h2>
          <p>
            Fashion isn't about fitting in. It's about creating a version of yourself
            that nobody else can copy.
          </p>
          <a href="#collections" className="btn btn-primary">Discover The Edit</a>
        </div>
      </section>

      <section className="section" id="collections">
        <div className="section-head">
          <p className="small-label">STYLE STORIES</p>
          <h2>More Collections</h2>
          <p>Explore carefully selected pieces made for different moods and moments.</p>
        </div>

        <div className="collection-grid">
          {collections.map((c, index) => (
            <a href="#products" className="collection-card" key={c.title}>
              <img src={"/images/" + c.image} alt={c.title} loading="lazy" onError={(e) => (e.target.style.opacity = 0)} />
              <div className="collection-text">
                <span>0{index + 1} / {c.tag}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
