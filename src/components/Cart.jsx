import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiPlus, FiMinus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

const Cart = ({ onCheckout }) => {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice } =
        useCart();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        className="cart-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                    />
                    <motion.aside
                        className="cart"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    >
                        <div className="cart__header">
                            <h2 className="cart__title">
                                <FiShoppingBag /> Keranjang
                            </h2>
                            <button
                                className="cart__close"
                                onClick={() => setIsCartOpen(false)}
                            >
                                <FiX />
                            </button>
                        </div>

                        {cart.length === 0 ? (
                            <div className="cart__empty">
                                <span className="cart__empty-icon">🛒</span>
                                <p>Keranjang masih kosong</p>
                                <button
                                    className="btn btn--primary"
                                    onClick={() => setIsCartOpen(false)}
                                >
                                    Lihat Menu
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="cart__items">
                                    <AnimatePresence>
                                        {cart.map((item) => (
                                            <motion.div
                                                key={item.id}
                                                className="cart-item"
                                                layout
                                                initial={{ opacity: 0, x: 30 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -30 }}
                                            >
                                                <div
                                                    className="cart-item__icon"
                                                    style={{ background: item.gradient }}
                                                >
                                                    {item.emoji}
                                                </div>
                                                <div className="cart-item__info">
                                                    <h4>{item.name}</h4>
                                                    <span className="cart-item__price">
                                                        {formatPrice(item.price)}
                                                    </span>
                                                </div>
                                                <div className="cart-item__controls">
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.quantity - 1)
                                                        }
                                                    >
                                                        <FiMinus />
                                                    </button>
                                                    <span>{item.quantity}</span>
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.quantity + 1)
                                                        }
                                                    >
                                                        <FiPlus />
                                                    </button>
                                                </div>
                                                <button
                                                    className="cart-item__remove"
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    <FiTrash2 />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>

                                <div className="cart__footer">
                                    <div className="cart__total">
                                        <span>Total</span>
                                        <strong>{formatPrice(totalPrice)}</strong>
                                    </div>
                                    <button
                                        className="btn btn--primary btn--block"
                                        onClick={onCheckout}
                                    >
                                        Checkout
                                    </button>
                                </div>
                            </>
                        )}
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
};

export default Cart;
