import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Order from "./pages/Order";
import Login from "./pages/Login";
import Payment from "./pages/payment";
import Footer from "./components/Footer"; 

function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  

  // ✅ Add to cart with quantity logic
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // ✅ Increase quantity
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // ✅ Decrease quantity
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Go to Order page
  const goToOrderPage = (product) => {
    setSelectedProduct(product);
    setPage("order");
  };

  // ✅ Show login first
  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <div>
      {/* Navbar with Logout */}
      <Navbar setPage={setPage} cart={cart} setIsLoggedIn={setIsLoggedIn} />

      {/* Pages */}
      {page === "home" && (
        <Home addToCart={addToCart} goToOrderPage={goToOrderPage} />
      )}

      {page === "cart" && (
        <Cart
          cart={cart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          setPage={setPage}
        />
      )}

      {page === "about" && <About />}
      {page === "contact" && <Contact />}
      {page === "order" && (
        <Order product={selectedProduct} addToCart={addToCart} />
      )}

      {page === "payment" && (
        <Payment setPage={setPage} cart={cart} />
      )}

      {/* Footer with currentPage prop */}
      <Footer currentPage={page} />
    </div>
  );
}

export default App;