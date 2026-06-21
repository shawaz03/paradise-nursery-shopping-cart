import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  
  // Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart.items);

  // Helper function to extract numerical price from cost (handles both numbers and string formats like "$15")
  const parseCost = (costValue) => {
    if (typeof costValue === 'number') return costValue;
    return parseFloat(costValue.toString().replace('$', '')) || 0;
  };

  // Calculate total cart amount
  const calculateTotalAmount = () => {
    const total = cartItems.reduce((sum, item) => sum + parseCost(item.cost) * item.quantity, 0);
    return total.toFixed(2);
  };

  // Calculate total cost for a specific plant in the cart
  const calculateTotalCost = (item) => {
    const cost = parseCost(item.cost);
    return (cost * item.quantity).toFixed(2);
  };

  // Increment item quantity
  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  // Decrement item quantity (removes if quantity reaches 0 or below)
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  // Remove item from cart completely
  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Checkout alert
  const handleCheckout = () => {
    alert('Coming Soon');
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart-message">
          <p className="empty-cart-text">Your cart is currently empty.</p>
          <button 
            className="continue-shopping-btn" 
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div>
          <div className="cart-items-list">
            {cartItems.map((item, idx) => (
              <div key={idx} className="cart-item">
                <img 
                  className="cart-item-image" 
                  src={item.image} 
                  alt={item.name} 
                />
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">Unit Price: ${parseCost(item.cost)}</p>
                  
                  {/* Quantity adjustment buttons */}
                  <div className="cart-item-quantity">
                    <button 
                      className="quantity-btn" 
                      onClick={() => handleDecrement(item)}
                    >
                      -
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button 
                      className="quantity-btn" 
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>
                  </div>
                  
                  {/* Per item total cost */}
                  <p className="cart-item-total">
                    Total: ${calculateTotalCost(item)}
                  </p>
                </div>
                
                {/* Delete button */}
                <div className="cart-item-actions">
                  <button 
                    className="delete-btn" 
                    onClick={() => handleRemove(item)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart summary & CTA buttons */}
          <div className="cart-summary">
            <h3 className="cart-total-amount">
              Total Cart Amount: ${calculateTotalAmount()}
            </h3>
            <div className="cart-buttons-container">
              <button 
                className="continue-shopping-btn" 
                onClick={onContinueShopping}
              >
                Continue Shopping
              </button>
              <button 
                className="checkout-btn" 
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartItem;
