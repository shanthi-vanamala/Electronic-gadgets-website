import React from "react";

function Navbar({ setPage, cart, setIsLoggedIn }) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "99%",
        maxWidth: "1200px",
        zIndex: 1000,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 20px",
        background: "#222",
        color: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      {/* Brand */}
      <h2 style={{ margin: 0, fontSize: "20px", cursor: "pointer" }} onClick={() => setPage("home")}>
        MyShop
      </h2>

      {/* Links */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <span onClick={() => setPage("home")} style={{ cursor: "pointer" }}>
          Home
        </span>

        <span onClick={() => setPage("about")} style={{ cursor: "pointer" }}>
          About
        </span>

        <span onClick={() => setPage("contact")} style={{ cursor: "pointer" }}>
          Contact
        </span>

        <span
          onClick={() => setPage("cart")}
          style={{ position: "relative", cursor: "pointer", fontSize: "20px" }}
        >
          🛒
          {cart.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-8px",
                background: "red",
                color: "white",
                borderRadius: "50%",
                padding: "2px 5px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {cart.length}
            </span>
          )}
        </span>

        {/* ✅ Logout Button */}
        <span
          onClick={() => {
            setIsLoggedIn(false); // log out user
            setPage("home"); // optional: reset page after logout
          }}
          style={{
            cursor: "pointer",
            color: "#f87171",
            fontWeight: "bold",
            padding: "5px 10px",
            border: "1px solid #f87171",
            borderRadius: "5px",
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#f87171") & (e.target.style.color = "#fff")}
          onMouseOut={(e) => (e.target.style.background = "transparent") & (e.target.style.color = "#f87171")}
        >
          Logout
        </span>
      </div>
    </nav>
  );
}

export default Navbar;