import React from 'react';

function About() {
  return (
    <section id="about">
      <h2 className="section-title">About Barakah Modest Wear</h2>
      <p className="section-subtitle">Where Faith Meets Fashion</p>
      <div className="about-content">
        <div className="about-text">
          <h3>Our Story</h3>
          <p>At Barakah Modest Wear, we believe that modesty is a form of beauty that deserves to be celebrated. Our journey began with a simple mission: to provide high-quality, elegant Islamic attire that honors tradition while embracing contemporary style.</p>
          <p>Every piece in our collection is carefully selected and crafted to ensure the highest standards of quality, comfort, and modesty. From luxurious hijabs to elegant jallabiyas, we serve Muslim families seeking to express their faith through beautiful, modest fashion.</p>
          <p><strong>Our Mission:</strong> To empower Muslim men and women with premium modest wear that reflects their values, dignity, and personal style.</p>
        </div>
        <div className="about-image">
          <i className="fas fa-mosque"></i>
        </div>
      </div>
    </section>
  );
}

export default About;
