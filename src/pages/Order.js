import React, { useState } from "react";

function Order({ product, addToCart }) {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    mobile: "",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.address && formData.mobile) {
      addToCart(product);
      setOrderPlaced(true);
    } else {
      alert("Please fill all details!");
    }
  };

  if (!product) {
    return <p>Please select a product to place order.</p>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      {!orderPlaced ? (
        <>
          <h2>Order for {product.name}</h2>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" }}
          />
          <p>Price: ₹{product.price}</p>

          <form onSubmit={handleSubmit} style={{ marginTop: "15px" }}>
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{ width: "100%", padding: "8px", margin: "5px 0", borderRadius: "5px", border: "1px solid #ccc" }}
            />
            <input
              type="text"
              placeholder="Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              style={{ width: "100%", padding: "8px", margin: "5px 0", borderRadius: "5px", border: "1px solid #ccc" }}
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              style={{ width: "100%", padding: "8px", margin: "5px 0", borderRadius: "5px", border: "1px solid #ccc" }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: "#28a745",
                color: "#fff",
                border: "none",
                padding: "10px 15px",
                borderRadius: "5px",
                cursor: "pointer",
                marginTop: "10px",
                width: "100%",
                fontSize: "14px",
              }}
            >
              Place Order
            </button>
          </form>
        </>
      ) : (
        <>
          <h2>Thank You!</h2>
          <p>Your order for <strong>{product.name}</strong> has been placed.</p>
          <p>We will deliver to: {formData.address}</p>
          <p>Contact: {formData.mobile}</p>
        </>
      )}
    </div>
  );
}

export default Order;