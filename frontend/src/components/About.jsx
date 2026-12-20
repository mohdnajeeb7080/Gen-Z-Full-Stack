const points = [
  { title: "Authentic Products", text: "Quality you can trust." },
  { title: "Easy Returns", text: "Simple & hassle-free." },
  { title: "Secure Payments", text: "Safe every step." },
  { title: "Support", text: "We're here for you." }
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="section-head">
        <p className="small-label">WHY GENZ SHORE?</p>
        <h2>Your Style. Your Rules.</h2>
        <p>
          We believe fashion should feel personal. The GenZ Shore brings together modern
          silhouettes, timeless essentials and statement pieces for people who don't
          follow trends — they redefine them.
        </p>
      </div>
      <div className="about-grid">
        {points.map((p) => (
          <div className="about-card" key={p.title}>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
