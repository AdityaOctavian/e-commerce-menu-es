import { useState } from "react";
import { CartProvider, useCart } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import About from "./components/About";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

const AppContent = () => {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const { setIsCartOpen } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <About />
      </main>
      <Footer />
      <Cart onCheckout={handleCheckout} />
      <Checkout
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </>
  );
};

const App = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;
