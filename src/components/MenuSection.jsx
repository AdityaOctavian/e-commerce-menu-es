import { useState } from "react";
import { motion } from "framer-motion";
import products, { categories } from "../data/products";
import ProductCard from "./ProductCard";

const MenuSection = () => {
    const [activeCategory, setActiveCategory] = useState("Semua");

    const filteredProducts =
        activeCategory === "Semua"
            ? products
            : products.filter((p) => p.category === activeCategory);

    return (
        <section id="menu" className="menu-section">
            <div className="section-container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="section-badge">🍹 Menu Kami</span>
                    <h2 className="section-title">Pilihan Minuman Segar</h2>
                    <p className="section-subtitle">
                        Semua minuman dibuat fresh dari bahan-bahan berkualitas terbaik
                    </p>
                </motion.div>

                <div className="menu-section__filters">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`filter-btn ${activeCategory === cat ? "filter-btn--active" : ""}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <motion.div
                    className="menu-section__grid"
                    layout
                >
                    {filteredProducts.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default MenuSection;
