import React, { useState } from "react";

function ProductCard({ product, addToCart, goToOrderPage }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "10px",
        textAlign: "center",
        background: "#fff",
        fontSize: "15px",
        transition: "all 0.3s ease",
        transform: hovered ? "scale(1.05)" : "scale(1)",
        boxShadow: hovered
          ? "0 8px 20px rgba(0,0,0,0.3)"
          : "0 2px 8px rgba(0,0,0,0.1)",
        cursor: "pointer",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        onClick={() => goToOrderPage(product)} // ✅ click image to order
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px",
          transition: "transform 0.3s",
          transform: hovered ? "scale(1.05)" : "scale(1)",
        }}
      />
      <h3 onClick={() => goToOrderPage(product)}>{product.name}</h3> {/* click name to order */}
      <p>₹{product.price}</p>

      <button
        onClick={(e) => {
          e.stopPropagation(); // ✅ prevent triggering order page
          addToCart(product);
        }}
        style={{
          backgroundColor: "blue",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;