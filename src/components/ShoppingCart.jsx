import React from 'react';

function ShoppingCart({ isOpen, onClose, cart, onRemove, onUpdateQuantity }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    
    const orderSummary = cart.map(item => 
      `${item.name} x${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}`
    ).join('\n');
    
    alert(
      `🛒 ORDER SUMMARY\n\n${orderSummary}\n\n💰 TOTAL: ₦${total.toLocaleString()}\n\n` +
      `✅ In a real implementation, this would redirect to Paystack/Stripe payment gateway.\n\n` +
      `For now, please contact us via WhatsApp to complete your order!`
    );
  };

  return (
    <>
      <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="close-cart" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <i className="fas fa-shopping-bag"></i>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="cart-item-image">{item.icon}</div>
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-options">
                    Size: {item.selectedSize} | Color: {item.selectedColor}
                  </div>
                  <div className="cart-item-quantity">
                    <button className="qty-btn" onClick={() => onUpdateQuantity(index, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button className="qty-btn" onClick={() => onUpdateQuantity(index, 1)}>+</button>
                  </div>
                </div>
                <div>
                  <div className="cart-item-price">₦{(item.price * item.quantity).toLocaleString()}</div>
                  <button className="remove-item" onClick={() => onRemove(index)} title="Remove item">
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span>₦{total.toLocaleString()}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
}

export default ShoppingCart;
