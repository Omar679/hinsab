import React, { useState } from 'react';
import ProductCard from './ProductCard';

function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="products-container">
      {products.map((product) => (
        <ProductCard 
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
