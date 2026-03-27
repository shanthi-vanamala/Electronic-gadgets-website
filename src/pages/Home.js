import React from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/Products";

function Home({ addToCart, goToOrderPage }) {  // ✅ receive goToOrderPage from App.js
  return (
    <div style={{ paddingTop: "80px" }}> {/* space for fixed navbar */}

      {/* Hero/Banner Image */}
      <div style={{ width: "100%", marginBottom: "20px" }}>
        <img
          src="https://template.canva.com/EAE9RfHZXio/1/0/1600w-hJY8YJOmDgw.jpg"
          alt="Electronic Gadgets"
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "500px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />
      </div>

      <h2 style={{ marginLeft: "20px" }}>Home</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          padding: "20px"
        }}
      >
        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
            goToOrderPage={goToOrderPage}  // ✅ pass the function
          />
        ))}
      </div>
    </div>
  );
}

export default Home;