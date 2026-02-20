import { motion } from "framer-motion";
import { FiPlus, FiCheck } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import { useState } from "react";

const ProductCard = ({ product, index }) => {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);
    const [imgError, setImgError] = useState(false);

    const handleAdd = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
    };

    const showImage = product.image && !imgError;

    return (
        <motion.div
            className="product-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div
                className="product-card__image"
                style={{ background: product.gradient }}
            >
                {showImage ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-card__img"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <span className="product-card__emoji">{product.emoji}</span>
                )}
                <span className="product-card__category">{product.category}</span>
            </div>

            <div className="product-card__body">
                <h3 className="product-card__name">{product.name}</h3>
                <p className="product-card__desc">{product.description}</p>

                <div className="product-card__footer">
                    <span className="product-card__price">
                        {formatPrice(product.price)}
                    </span>
                    <motion.button
                        className={`product-card__add-btn ${added ? "product-card__add-btn--added" : ""}`}
                        onClick={handleAdd}
                        whileTap={{ scale: 0.9 }}
                    >
                        {added ? <FiCheck /> : <FiPlus />}
                        {added ? "Ditambahkan" : "Tambah"}
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
