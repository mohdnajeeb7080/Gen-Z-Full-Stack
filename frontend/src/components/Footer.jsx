export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <div>
          <a href="#home" className="logo">
            <span className="logo-box">GZ</span>
            <span className="logo-text"><b>The GenZ</b> SHORE</span>
          </a>
          <p className="footer-about">Fashion for the generation that creates its own rules.</p>
        </div>
        <div>
          <h4>SHOP</h4>
          <a href="#products">All Products</a>
          <a href="#products">Shirts</a>
          <a href="#products">Pants</a>
          <a href="#products">Shoes</a>
          <a href="#products">Accessories</a>
        </div>
        <div>
          <h4>COMPANY</h4>
          <a href="#about">About Us</a>
          <a href="#about">Our Story</a>
          <a href="#contact">Careers</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <h4>HELP</h4>
          <a href="#contact">Shipping &amp; Delivery</a>
          <a href="#contact">Returns</a>
          <a href="#contact">Privacy Policy</a>
          <a href="#contact">Terms &amp; Conditions</a>
        </div>
        <div>
          <h4>CONTACT</h4>
          <p>Lucknow, Uttar Pradesh, India</p>
          <p>hello@thegenzshore.com</p>
          <p>+91 90000 00000</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 The GenZ Shore. All Rights Reserved.</p>
        <p>Designed for the next generation.</p>
      </div>
    </footer>
  );
}
