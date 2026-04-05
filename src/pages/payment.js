import React, { useState } from "react";

function Payment({ setPage, cart }) {
  const [form, setForm] = useState({
    name: "",
    card: "",
    expiry: "",
    cvv: "",
  });

  const [showSummary, setShowSummary] = useState(false); // ✅ toggle

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    if (!form.name || !form.card || !form.expiry || !form.cvv) {
      alert("Please fill all details ⚠️");
      return;
    }

    if (form.card.length < 16) {
      alert("Invalid Card Number ❌");
      return;
    }

    alert("Payment Successful ✅");
    setPage("home");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "40px",
        background: "#f5f7fa",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "400px", // ✅ smaller professional card
          background: "#fff",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>💳 Payment Details</h2>

        <input
          type="text"
          name="name"
          placeholder="Card Holder Name"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          name="card"
          placeholder="Card Number"
          onChange={handleChange}
          style={inputStyle}
        />

        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            name="expiry"
            placeholder="MM/YY"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="password"
            name="cvv"
            placeholder="CVV"
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        {/* ✅ Toggle Summary Button */}
        <button
          onClick={() => setShowSummary(!showSummary)}
          style={{
            width: "100%",
            padding: "10px",
            background: "#eee",
            border: "none",
            borderRadius: "6px",
            marginTop: "10px",
            cursor: "pointer",
          }}
        >
          {showSummary ? "Hide Order Summary" : "View Order Summary"}
        </button>

        {/* ✅ Order Summary (Toggle) */}
        {showSummary && (
          <div style={{ marginTop: "15px" }}>
            <h3>🧾 Order Summary</h3>

            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "5px",
                  fontSize: "14px",
                }}
              >
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}

            <hr />
            <h4>Total: ₹{totalPrice}</h4>
          </div>
        )}

        {/* Pay Button */}
        <button
          onClick={handlePayment}
          style={{
            width: "100%",
            padding: "12px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "6px",
            marginTop: "15px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Pay ₹{totalPrice}
        </button>

        {/* Back Button */}
        <button
          onClick={() => setPage("cart")}
          style={{
            width: "100%",
            padding: "10px",
            background: "#ccc",
            border: "none",
            borderRadius: "6px",
            marginTop: "10px",
            cursor: "pointer",
          }}
        >
          Back to Cart
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

export default Payment;