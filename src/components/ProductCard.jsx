import React, { useState } from 'react';

function ProductCard({ product, onAddToCart }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const handleQuickView = () => {
    alert(`Quick View: ${product.name}\n\nPrice: ₦${product.price.toLocaleString()}\n\n${product.description}\n\nClick "Add" to purchase!`);
  };

  // Creates a flying clone of the clicked element and animates it to the cart icon.
  const handleAddClick = (e) => {
    const button = e.currentTarget;
    const cartIcon = document.querySelector('.shop-cart-btn') || document.querySelector('.cart-icon');

    // If no cart icon is present, just add immediately.
    if (!cartIcon) {
      onAddToCart(product.id);
      return;
    }

    // Clone the button to animate
    const clone = button.cloneNode(true);
    clone.classList.add('flying-clone');

    const btnRect = button.getBoundingClientRect();
    clone.style.position = 'fixed';
    clone.style.left = `${btnRect.left}px`;
    clone.style.top = `${btnRect.top}px`;
    clone.style.width = `${btnRect.width}px`;
    clone.style.height = `${btnRect.height}px`;
    clone.style.margin = '0';
    clone.style.zIndex = 10000;
    clone.style.pointerEvents = 'none';

    document.body.appendChild(clone);

    // Force reflow so the transition will run
    clone.getBoundingClientRect();

    const cartRect = cartIcon.getBoundingClientRect();
    const translateX = cartRect.left + cartRect.width / 2 - (btnRect.left + btnRect.width / 2);
    const translateY = cartRect.top + cartRect.height / 2 - (btnRect.top + btnRect.height / 2);

    // Apply transform and fade
    clone.style.transition = 'transform 0.8s cubic-bezier(.2,.8,.2,1), opacity 0.6s ease';
    clone.style.transform = `translate(${translateX}px, ${translateY}px) scale(0.2)`;
    clone.style.opacity = '0.6';

    // After animation completes, remove clone and update cart
    const cleanup = () => {
      if (clone && clone.parentNode) clone.parentNode.removeChild(clone);
      onAddToCart(product.id);
    };

    clone.addEventListener('transitionend', cleanup, { once: true });
  };

  return (
    <div className="product-card">
      {product.badge && <div className="product-badge">{product.badge}</div>}
      <div className="product-image">
        <span>{product.icon}</span>
        <div className="quick-view" onClick={handleQuickView}>
          <i className="fas fa-eye"></i> Quick View
        </div>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-options">
          <div className="option-group">
            <div className="option-label">Colors:</div>
            <div className="color-options">
              {product.colors.map((color, idx) => (
                <div 
                  key={idx}
                  className={`color-option ${color === selectedColor ? 'selected' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                ></div>
              ))}
            </div>
          </div>
          {product.sizes.length > 1 && (
            <div className="option-group">
              <div className="option-label">Sizes:</div>
              <div className="size-options">
                {product.sizes.map((size, idx) => (
                  <div 
                    key={idx}
                    className={`size-option ${size === selectedSize ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="product-footer">
          <div>
            <span className="product-price">₦{product.price.toLocaleString()}</span>
            {product.oldPrice && <span className="price-old">₦{product.oldPrice.toLocaleString()}</span>}
          </div>
          <button className="add-to-cart" onClick={handleAddClick} aria-label={`Add ${product.name} to cart`}>
            <i className="fas fa-cart-plus"></i> Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
