import React, { useState } from "react";
import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Order from "./pages/Order";
import Login from "./pages/Login";

function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // ✅ ADD THIS

  // Add product to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Go to Order page
  const goToOrderPage = (product) => {
    setSelectedProduct(product);
    setPage("order");
  };

  // ✅ SHOW LOGIN FIRST
  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <div>
      {/* Navbar */}
      <Navbar setPage={setPage} cart={cart} />

      {/* Pages */}
      {page === "home" && (
        <Home addToCart={addToCart} goToOrderPage={goToOrderPage} />
      )}
      {page === "cart" && <Cart cart={cart} />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}
      {page === "order" && (
        <Order product={selectedProduct} addToCart={addToCart} />
      )}

      {/* <Footer /> */}
    </div>
  );
}

export default App;