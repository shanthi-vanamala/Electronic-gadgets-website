import React from "react";

function Cart({ cart, increaseQty, decreaseQty, setPage }) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "30px", background: "#f5f7fa", minHeight: "100vh" }}>
      <h2 style={{ marginBottom: "20px" }}>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p style={{ fontSize: "18px" }}>Cart is empty</p>
      ) : (
        <div
          style={{
            maxWidth: "800px",
            margin: "auto",
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                borderBottom: "1px solid #eee",
                padding: "15px 0",
              }}
            >
              {/* Product Info */}
              <div style={{ flex: 2 }}>
                <h4 style={{ margin: 0 }}>{item.name}</h4>
                <p style={{ margin: "5px 0", color: "#555" }}>
                  ₹{item.price}
                </p>
              </div>

              {/* Quantity Controls (Centered) */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    overflow: "hidden",
                  }}
                >
                  <button
                    onClick={() => decreaseQty(item.id)}
                    style={btnStyle}
                  >
                    -
                  </button>

                  <span style={qtyStyle}>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    style={btnStyle}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Item Total (Right aligned) */}
              <div
                style={{
                  flex: 1,
                  textAlign: "right",
                  fontWeight: "bold",
                }}
              >
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))}

          {/* Total Section */}
          <div
            style={{
              marginTop: "20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h3>Total: ₹{totalPrice}</h3>

            <button
              disabled={cart.length === 0}
              onClick={() => setPage("payment")}
              style={{
                background: cart.length === 0 ? "#ccc" : "#007bff",
                color: "#fff",
                border: "none",
                padding: "10px 20px",
                borderRadius: "6px",
                cursor: cart.length === 0 ? "not-allowed" : "pointer",
                fontSize: "16px",
              }}
            >
              Proceed to Checkout
            </button>
          </div>

          {/* Optional Message */}
          {cart.length === 0 && (
            <p style={{ color: "red", marginTop: "10px" }}>
              Add items to proceed checkout
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ✅ Styles (clean & reusable)
const btnStyle = {
  padding: "6px 12px",
  border: "none",
  background: "#eee",
  cursor: "pointer",
  fontSize: "16px",
};

const qtyStyle = {
  padding: "6px 12px",
  minWidth: "30px",
  textAlign: "center",
  fontWeight: "bold",
};

export default Cart;