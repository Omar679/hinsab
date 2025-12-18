import React from 'react';

function Footer() {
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
    <footer>
      <div className="footer-social-content">
        <h2>Connect with Us</h2>
        <p>Follow us on social media for updates, new arrivals, and special offers</p>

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

        <div className="footer-bottom">
          <p>&copy; 2024 HinSab Modest Wear. All rights reserved. | Designed with ♥ for the Muslim Ummah</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
