import React from 'react';

function WhatsAppButton() {
  return (
    <a 
      href="https://wa.me/234XXXXXXXXXX" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="whatsapp-float" 
      aria-label="Contact us on WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
    </a>
  );
}

export default WhatsAppButton;
