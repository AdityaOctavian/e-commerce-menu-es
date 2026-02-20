import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const { totalItems, setIsCartOpen } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setMobileOpen(false);
    };

    return (
        <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
            <div className="navbar__container">
                <a className="navbar__logo" href="#" onClick={() => scrollTo("hero")}>
                    <span className="navbar__logo-icon">🧊</span>
                    <span className="navbar__logo-text">Es Segar</span>
                </a>

                <div className={`navbar__links ${mobileOpen ? "navbar__links--open" : ""}`}>
                    <button className="navbar__link" onClick={() => scrollTo("hero")}>Beranda</button>
                    <button className="navbar__link" onClick={() => scrollTo("menu")}>Menu</button>
                    <button className="navbar__link" onClick={() => scrollTo("about")}>Tentang</button>
                    <button className="navbar__link" onClick={() => scrollTo("footer")}>Kontak</button>
                    <button
                        className="navbar__mobile-close"
                        onClick={() => setMobileOpen(false)}
                    >
                        <FiX />
                    </button>
                </div>

                <div className="navbar__actions">
                    <button
                        className="navbar__cart-btn"
                        onClick={() => setIsCartOpen(true)}
                        aria-label="Buka keranjang"
                    >
                        <FiShoppingCart />
                        <AnimatePresence>
                            {totalItems > 0 && (
                                <motion.span
                                    className="navbar__cart-badge"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    key={totalItems}
                                >
                                    {totalItems}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>
                    <button
                        className="navbar__hamburger"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <FiMenu />
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="navbar__overlay" onClick={() => setMobileOpen(false)} />
            )}
        </nav>
    );
};

export default Navbar;
