import React from 'react';

function ShopControls({ cartCount, onCartClick, onFilter, onSort, currentFilter }) {
  return (
    <div className="shop-controls">
      <div className="categories">
        <button 
          className={`category-btn ${currentFilter === 'all' ? 'active' : ''}`}
          onClick={() => onFilter('all')}
        >
          All Products
        </button>
        <button 
          className={`category-btn ${currentFilter === 'hijabs' ? 'active' : ''}`}
          onClick={() => onFilter('hijabs')}
        >
          Women's Hijabs
        </button>
        <button 
          className={`category-btn ${currentFilter === 'jallabiyas' ? 'active' : ''}`}
          onClick={() => onFilter('jallabiyas')}
        >
          Men's Jallabiyas
        </button>
        <button 
          className={`category-btn ${currentFilter === 'couples' ? 'active' : ''}`}
          onClick={() => onFilter('couples')}
        >
          Couples Sets
        </button>
      </div>
      <div className="sort-filter">
        <select onChange={(e) => onSort(e.target.value)} aria-label="Sort products">
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
        <button className="shop-cart-btn" onClick={onCartClick} aria-label="Open cart">
          <i className="fas fa-shopping-cart"></i>
          <span className="cart-count-inline">{cartCount}</span>
        </button>
      </div>
    </div>
  );
}

export default ShopControls;
