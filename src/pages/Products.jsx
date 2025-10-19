import React from "react";
import "./Products.css";

const products = [
  { id: 1, name: "Air Zoom Alpha", price: 4999, image: "../../public/models/Image/shoe1.png", rating: 4.5, discount: 20, stock: 5 },
  { id: 2, name: "Retro Max", price: 5499, image: "../../public/models/Image/shoe2.png", rating: 4.2, discount: 15, stock: 8 },
  { id: 3, name: "Street Runner", price: 3999, image: "../../public/models/Image/shoe3.png", rating: 4.0, discount: 10, stock: 0 },
  { id: 4, name: "Speedster", price: 4499, image: "../../public/models/Image/shoe4.png", rating: 4.3, discount: 12, stock: 10 },
  { id: 5, name: "Trail Blazer", price: 4799, image: "../../public/models/Image/shoe5.png", rating: 4.1, discount: 18, stock: 6 },
  { id: 6, name: "Urban Sprint", price: 4299, image: "../../public/models/Image/shoe6.png", rating: 4.4, discount: 22, stock: 3 },
  { id: 7, name: "Classic Flex", price: 3999, image: "../../public/models/Image/shoe7.png", rating: 4.2, discount: 8, stock: 12 },
  { id: 8, name: "Gel Runner", price: 4599, image: "../../public/models/Image/shoe8.png", rating: 4.6, discount: 25, stock: 7 },
];
const Products = () => {
  return (
    <div className="products-page">
      <h2>Our Latest Collection</h2>
      <div className="product-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <div className="product-image">
              <img src={item.image} alt={item.name} />
              {item.discount && <span className="discount-badge">{item.discount}% OFF</span>}
            </div>
            <div className="product-info">
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <p className="rating">{"⭐".repeat(Math.floor(item.rating))} ({item.rating.toFixed(1)})</p>
              <p className={`stock ${item.stock > 0 ? "in-stock" : "out-stock"}`}>
                {item.stock > 0 ? "In Stock" : "Out of Stock"}
              </p>
              <button className="add-to-cart-btn" disabled={item.stock === 0}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
