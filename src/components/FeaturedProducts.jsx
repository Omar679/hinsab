import React from 'react';
import { Link } from 'react-router-dom';

function FeaturedProducts() {
  const products = [
    {
      id: 1,
      title: 'Premium Hijabs',
      icon: '🧕',
      description: 'Luxurious, breathable fabrics in elegant designs. Available in various colors and styles to match every occasion.',
      link: '/collections/hijabs'
    },
    {
      id: 2,
      title: "Men's Jallabiyas",
      icon: '👔',
      description: 'Comfortable, elegant jallabiyas for everyday wear and special occasions. Premium quality cotton and blends.',
      link: '/collections/jallabiyas'
    },

    {
      id: 3,
      title: 'Hijab For Haj and Umrah',
      icon: '🕋',
      description: 'Specially designed hijabs for pilgrimage. Lightweight, quick-dry fabrics perfect for the sacred journey to Mecca.',
      link: '/collections/hajj-umrah'
    },
    {
      id: 4,
      title: 'Sports Hijab',
      icon: '⚽',
      description: 'Performance hijabs for active lifestyles. Moisture-wicking, secure fit, and breathable materials for all your sports activities.',
      link: '/collections/sports'
    },
    {
      id: 5,
      title: 'Niqabi Hijab',
      icon: '👤',
      description: 'Modest and elegant niqabi hijabs with premium face veil. Designed for comfort and complete coverage with breathable fabrics.',
      link: '/collections/niqabi'
    },
    {
      id: 6,
      title: 'Couples Sets',
      icon: '💑',
      description: 'Matching hijab and jallabiya sets for couples. Perfect for special occasions, Eid, and family gatherings.',
      link: '/collections/couples'
    }
  ];

  return (
    <section id="products">
      <h2 className="section-title">Featured Collections</h2>
      <p className="section-subtitle">Explore our curated selection of modest fashion</p>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <span style={{ fontSize: '5rem' }}>{product.icon}</span>
            </div>
            <div className="product-info">
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <Link to={product.link} className="btn btn-primary">View Collection</Link>
            </div>
          </div>
        ))}
      </div>

      <div className="couples-banner">
        <h3>Exclusive Couples Collection</h3>
        <p>Matching sets designed to celebrate unity and elegance. Perfect for weddings, Eid, and special moments together.</p>
        <Link to="/shop" className="btn btn-primary">Explore Couples Sets</Link>
      </div>
    </section>
  );
}

export default FeaturedProducts;
