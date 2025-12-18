import React from 'react';

function Contact() {
  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: 'fab fa-whatsapp',
      url: 'https://wa.me/234XXXXXXXXXX',
      color: '#25D366'
    },
    {
      name: 'Instagram',
      icon: 'fab fa-instagram',
      url: 'https://instagram.com',
      color: '#E4405F'
    },
    {
      name: 'Facebook',
      icon: 'fab fa-facebook',
      url: 'https://facebook.com',
      color: '#1877F2'
    },
    {
      name: 'Twitter',
      icon: 'fab fa-twitter',
      url: 'https://twitter.com',
      color: '#1DA1F2'
    }
  ];

  return (
    <section id="contact" >
      <h2 className="section-title">Connect with Us</h2>
      <p className="section-subtitle">Follow us on social media for updates, new arrivals, and special offers</p>
      <div >
        {/* <div className="contact-info">
          <div className="contact-item">
            <i className="fas fa-map-marker-alt"></i>
            <div>
              <h4>Our Location</h4>
              <p>123 Modest Fashion Street<br />Port Harcourt, Rivers State, Nigeria</p>
            </div>
          </div>
          <div className="contact-item">
            <i className="fas fa-phone"></i>
            <div>
              <h4>Phone</h4>
              <p>+234 XXX XXX XXXX</p>
            </div>
          </div>
          <div className="contact-item">
            <i className="fas fa-envelope"></i>
            <div>
              <h4>Email</h4>
              <p>info@barakahmodest.com</p>
            </div>
          </div>
          <div className="contact-item">
            <i className="fas fa-clock"></i>
            <div>
              <h4>Business Hours</h4>
              <p>Mon - Sat: 9:00 AM - 6:00 PM<br />Sunday: Closed</p>
            </div>
          </div>
        </div> */}

        <div className="contact-social-section">

          <div className="social-links-grid">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-card"
                style={{ '--hover-color': social.color }}
              >
                <i className={social.icon}></i>
                <span>{social.name}</span>
              </a>
            ))}
          </div>

          <div className="contact-cta">
            <a
              href="https://wa.me/234XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-large"
            >
              <i className="fab fa-whatsapp"></i>
              Order via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
