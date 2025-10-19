import React from "react";
import "./Cart.css";

const Cart = () => {
  // Example cart items (for placeholder)
  const cartItems = []; // [] means empty cart

  return (
    <div className="cart-page">
      <div className="cart-wrapper">
        <h1>Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is currently empty.</p>
            <button className="go-shop-btn">Go Shopping</button>
          </div>
        ) : (
          <div className="cart-container">
            {cartItems.map((item, index) => (
              <div className="cart-item" key={index}>
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                  <div className="quantity-control">
                    <button>-</button>
                    <span>{item.qty}</span>
                    <button>+</button>
                  </div>
                </div>
                <div className="item-total">
                  <p>₹{item.price * item.qty}</p>
                </div>
              </div>
            ))}

            <div className="cart-summary">
              <p>Total: ₹{/* calculate total here */}</p>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
