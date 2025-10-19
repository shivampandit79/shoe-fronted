import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { name, price, image, rating, discount, stock } = product;

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={image} alt={name} />
        {discount && <span className="discount-badge">{discount}% OFF</span>}
      </div>

      <div className="product-info">
        <h3>{name}</h3>
        <p className="price">₹{price}</p>
        {rating && (
          <p className="rating">
            {"⭐".repeat(Math.floor(rating))} ({rating.toFixed(1)})
          </p>
        )}
        <p className={`stock ${stock > 0 ? "in-stock" : "out-stock"}`}>
          {stock > 0 ? "In Stock" : "Out of Stock"}
        </p>
        <button className="buy-btn" disabled={stock === 0}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
