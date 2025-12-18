import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Elegance Meets Modesty</h1>
        <p>Discover premium Hijabs, Jallabiyas, and matching couples collections crafted with care and faith</p>
        <div className="cta-buttons">
          <Link to="/shop" className="btn btn-primary">Shop Collection</Link>
          <a href="#about" className="btn btn-secondary">Learn More</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
