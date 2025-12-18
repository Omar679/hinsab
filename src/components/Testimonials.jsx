import React from 'react';

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      text: 'The quality of the hijabs is exceptional! Beautiful fabrics, elegant designs, and true to the pictures. I\'ve recommended Barakah to all my friends.',
      author: 'Aisha M.'
    },
    {
      id: 2,
      text: 'Finally found jallabiyas that are both comfortable and stylish. The fit is perfect and the material is premium quality. Will definitely order again!',
      author: 'Ibrahim K.'
    },
    {
      id: 3,
      text: 'We bought a couples set for Eid and received so many compliments! The matching design is beautiful and the quality exceeded our expectations. MashaAllah!',
      author: 'Fatima & Ahmed R.'
    }
  ];

  return (
    <section className="testimonials" id="testimonials">
      <h2 className="section-title">What Our Customers Say</h2>
      <p className="section-subtitle">Join thousands of satisfied customers worldwide</p>
      <div className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">"{testimonial.text}"</p>
            <p className="testimonial-author">- {testimonial.author}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
