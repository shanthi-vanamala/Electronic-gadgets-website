import React, { useState } from "react";

function Contact() {
  const [hoverEmail, setHoverEmail] = useState(false);
  const [hoverPhone, setHoverPhone] = useState(false);
  const [hoverOffice, setHoverOffice] = useState(false);
  const [hoverSocial, setHoverSocial] = useState(false);
  const [hoverForm, setHoverForm] = useState(false);

  // Form state
  const [formData, setFormData] = useState({ name: "", email: "", mobile: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.mobile && formData.message) {
      alert(`Thanks ${formData.name}! Your message has been sent successfully. ✅`);
      setFormData({ name: "", email: "", mobile: "", message: "" });
    } else {
      alert("Please fill in all fields.");
    }
  };

  const cardStyle = (hovered) => ({
    flex: "1 1 250px",
    padding: "20px",
    borderRadius: "10px",
    background: "#f9f9f9",
    textAlign: "center",
    boxShadow: hovered ? "0 12px 25px rgba(0,0,0,0.2)" : "0 4px 15px rgba(0,0,0,0.1)",
    transform: hovered ? "translateY(-5px)" : "translateY(0)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  });

  return (
    <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "100px auto 50px", fontFamily: "Arial, sans-serif", lineHeight: "1.6" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px", fontSize: "36px" }}>Contact Us</h1>

      {/* Support Cards */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", marginBottom: "40px" }}>
        <div style={cardStyle(hoverEmail)} onMouseEnter={() => setHoverEmail(true)} onMouseLeave={() => setHoverEmail(false)}>
          <h3>Email Support</h3>
          <p><strong>📧 Email:</strong> <a href="mailto:support@myshop.com" style={{ textDecoration: "none", color: "#007BFF" }}>support@myshop.com</a></p>
          <p>We reply within 24 hours.</p>
        </div>

        <div style={cardStyle(hoverPhone)} onMouseEnter={() => setHoverPhone(true)} onMouseLeave={() => setHoverPhone(false)}>
          <h3>Call Us</h3>
          <p><strong>📞 Phone:</strong> <a href="tel:+911234567890" style={{ textDecoration: "none", color: "#007BFF" }}>+91 123 456 7890</a></p>
          <p>Support Hours: Mon – Fri, 9:00 AM – 6:00 PM</p>
        </div>

        <div style={cardStyle(hoverOffice)} onMouseEnter={() => setHoverOffice(true)} onMouseLeave={() => setHoverOffice(false)}>
          <h3>Visit Our Office</h3>
          <p>🏢 MyShop Pvt Ltd.</p>
          <p>123 Tech Street, Hyderabad, Telangana, India</p>
        </div>
      </div>

      {/* Social Media Section */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "40px",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: hoverSocial ? "0 12px 25px rgba(0,0,0,0.2)" : "0 4px 15px rgba(0,0,0,0.1)",
          transform: hoverSocial ? "translateY(-5px)" : "translateY(0)",
          transition: "all 0.3s ease",
          cursor: "pointer",
        }}
        onMouseEnter={() => setHoverSocial(true)}
        onMouseLeave={() => setHoverSocial(false)}
      >
        <h2>Follow Us</h2>
        <p>Stay connected for updates, offers, and tech tips!</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", fontSize: "20px" }}>
          <a href="https://www.facebook.com/myshop" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "#4267B2" }}>Facebook</a>
          <a href="https://www.twitter.com/myshop" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "#1DA1F2" }}>Twitter</a>
          <a href="https://www.instagram.com/myshop" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "#C13584" }}>Instagram</a>
        </div>
      </div>

      {/* Contact Form */}
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "30px",
          borderRadius: "12px",
          background: "#f9f9f9",
          boxShadow: hoverForm ? "0 12px 25px rgba(0,0,0,0.2)" : "0 4px 15px rgba(0,0,0,0.1)",
          transform: hoverForm ? "translateY(-5px)" : "translateY(0)",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={() => setHoverForm(true)}
        onMouseLeave={() => setHoverForm(false)}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Send Us a Message</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "16px" }}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "16px" }}
          />
          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "16px" }}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "16px", resize: "none" }}
          />
          <button
            type="submit"
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "#007BFF",
              color: "#fff",
              fontSize: "16px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: hoverForm ? "0 12px 25px rgba(0,0,0,0.2)" : "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;