import React from "react";

function Footer({ currentPage }) {
  // Footer link style
  const linkStyle = (page) => ({
    fontSize: "14px",
    color: page === currentPage ? "#fff" : "#ccc",
    fontWeight: page === currentPage ? "bold" : "normal",
    cursor: "pointer",
    margin: "5px 0",
  });

  return (
    <footer
      style={{
        background: "#1f2937",
        color: "#fff",
        padding: "40px 20px",
        marginTop: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {/* Brand */}
        <div style={{ flex: 1 }}>
          <h2>🛍️ MyShop</h2>
          <p style={{ color: "#ccc", fontSize: "14px" }}>
            Your one-stop shop for electronics and gadgets. Quality products at
            the best prices.
          </p>
        </div>

        {/* Quick Links */}
        <div style={{ flex: 1 }}>
          <h3>Quick Links</h3>
          <p style={linkStyle("home")}>Home</p>
          <p style={linkStyle("cart")}>Cart</p>
          <p style={linkStyle("about")}>About</p>
          <p style={linkStyle("contact")}>Contact</p>
        </div>

        {/* Support */}
        <div style={{ flex: 1 }}>
          <h3>Support</h3>
          <p style={{ fontSize: "14px", color: "#ccc" }}>Help Center</p>
          <p style={{ fontSize: "14px", color: "#ccc" }}>Terms & Conditions</p>
          <p style={{ fontSize: "14px", color: "#ccc" }}>Privacy Policy</p>
        </div>

        {/* Contact */}
        <div style={{ flex: 1 }}>
          <h3>Contact</h3>
          <p style={{ fontSize: "14px", color: "#ccc" }}>📧 support@myshop.com</p>
          <p style={{ fontSize: "14px", color: "#ccc" }}>📞 +91 98765 43210</p>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          textAlign: "center",
          marginTop: "30px",
          borderTop: "1px solid #444",
          paddingTop: "15px",
          fontSize: "14px",
          color: "#aaa",
        }}
      >
        © 2026 MyShop. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;