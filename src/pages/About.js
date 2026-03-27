import React from "react";

function About() {
  const sectionStyle = {
    background: "#f9f9f9",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "default"
  };

  const sectionHover = {
    transform: "translateY(-5px)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
  };

  return (
    <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "auto", fontFamily: "Arial, sans-serif", lineHeight: "1.7" }}>
      
      <h1 style={{ textAlign: "center", marginBottom: "40px", fontSize: "36px", color: "#222" }}>About MyShop</h1>

      <div style={sectionStyle} onMouseEnter={e => e.currentTarget.style.transform = sectionHover.transform} onMouseLeave={e => e.currentTarget.style.transform = "none"}>
        <h2>🚀 Our Story</h2>
        <p>
          MyShop started with a vision to make technology accessible and enjoyable for everyone. 
          From a small online store to a trusted platform serving thousands of happy customers, our journey has been fueled by a passion for gadgets and innovation.
        </p>
      </div>

      <div style={sectionStyle} onMouseEnter={e => e.currentTarget.style.transform = sectionHover.transform} onMouseLeave={e => e.currentTarget.style.transform = "none"}>
        <h2>🎯 Vision & Mission</h2>
        <p>
          <strong>Vision:</strong> To be the leading online destination for tech enthusiasts worldwide.<br />
          <strong>Mission:</strong> To provide high-quality electronic products, seamless shopping, and exceptional customer service.
        </p>
      </div>

      <div style={sectionStyle} onMouseEnter={e => e.currentTarget.style.transform = sectionHover.transform} onMouseLeave={e => e.currentTarget.style.transform = "none"}>
        <h2>💡 Why Choose Us?</h2>
        <ul>
          <li>Extensive selection: smartphones, laptops, smartwatches, gaming, and more.</li>
          <li>Competitive prices with frequent deals and discounts.</li>
          <li>Fast, reliable, and secure doorstep delivery.</li>
          <li>Responsive customer support ready to help anytime.</li>
          <li>Trusted by thousands of happy customers worldwide.</li>
        </ul>
      </div>

      <div style={sectionStyle} onMouseEnter={e => e.currentTarget.style.transform = sectionHover.transform} onMouseLeave={e => e.currentTarget.style.transform = "none"}>
        <h2>🤝 Customer Promise</h2>
        <p>
          Customer satisfaction is at the heart of MyShop. Our team ensures you enjoy a smooth shopping experience — from selecting the right product, making easy payments, to timely delivery. 
          Your happiness is our success!
        </p>
      </div>

      <div style={{ textAlign: "center", padding: "30px", background: "#222", color: "white", borderRadius: "10px", marginTop: "40px" }}>
        <h2>📣 Join Our Community</h2>
        <p style={{ maxWidth: "700px", margin: "10px auto" }}>
          Stay updated with the latest tech trends, exclusive launches, and special offers by subscribing to our newsletter and following us on social media. 
          Let’s explore the future of technology together! 🌟
        </p>
      </div>

    </div>
  );
}

export default About;