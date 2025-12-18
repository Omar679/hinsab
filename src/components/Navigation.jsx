import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav>
      <div className="nav-container">
        <Link to="/" className="logo">
          HinSab <span>Modest</span>
        </Link>
        <button className="menu-toggle" onClick={toggleMenu}>
          <i className="fas fa-bars"></i>
        </button>
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/#about" onClick={closeMenu}>About</Link></li>
          <li><Link to="/#products" onClick={closeMenu}>Products</Link></li>
          <li><Link to="/#testimonials" onClick={closeMenu}>Testimonials</Link></li>
          <li><Link to="/#contact" onClick={closeMenu}>Contact</Link></li>
          <li><Link to="/shop" className="shop-btn" onClick={closeMenu}>Shop Now</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
