import React from 'react';

function ShopHeader() {
  return (
    <header className="shop-header">
      <div className="container">
        <div className="shop-header-inner">
          <div>
            <h1>Shop Our Collections</h1>
            <p className="shop-sub">Premium modest fashion for the modern Muslim family</p>
          </div>
          <div className="shop-search">
            {/* <input type="search" placeholder="Search products, e.g. hijab, jallabiya..." aria-label="Search products" /> */}
          </div>
        </div>
      </div>
    </header>
  );
}

export default ShopHeader;
