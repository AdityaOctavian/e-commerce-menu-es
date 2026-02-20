import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FiX,
    FiUser,
    FiPhone,
    FiMapPin,
    FiCreditCard,
    FiCheckCircle,
    FiArrowLeft,
} from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

const paymentMethods = [
    { id: "cash", label: "Cash / COD", icon: "💵", desc: "Bayar saat diterima" },
    { id: "transfer", label: "Transfer Bank", icon: "🏦", desc: "BCA / BRI / Mandiri" },
    { id: "ewallet", label: "E-Wallet", icon: "📱", desc: "GoPay / OVO / Dana" },
];

const Checkout = ({ isOpen, onClose }) => {
    const { cart, totalPrice, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        name: "",
        phone: "",
        address: "",
        paymentMethod: "cash",
        notes: "",
    });
    const [orderSuccess, setOrderSuccess] = useState(false);

    const deliveryFee = 5000;
    const grandTotal = totalPrice + deliveryFee;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step === 1) {
            setStep(2);
        } else {
            setOrderSuccess(true);
            setTimeout(() => {
                clearCart();
            }, 500);
        }
    };

    const handleClose = () => {
        setOrderSuccess(false);
        setStep(1);
        setForm({ name: "", phone: "", address: "", paymentMethod: "cash", notes: "" });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="checkout-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClose}
            >
                <motion.div
                    className="checkout"
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 50, scale: 0.95 }}
                    transition={{ type: "spring", damping: 25 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="checkout__header">
                        {step === 2 && !orderSuccess && (
                            <button className="checkout__back" onClick={() => setStep(1)}>
                                <FiArrowLeft />
                            </button>
                        )}
                        <h2 className="checkout__title">
                            {orderSuccess
                                ? "✅ Pesanan Berhasil!"
                                : step === 1
                                    ? "Informasi Pengiriman"
                                    : "Pembayaran"}
                        </h2>
                        <button className="checkout__close" onClick={handleClose}>
                            <FiX />
                        </button>
                    </div>

                    {orderSuccess ? (
                        <motion.div
                            className="checkout__success"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", damping: 15 }}
                        >
                            <motion.div
                                className="checkout__success-icon"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
                                transition={{ delay: 0.2, type: "spring" }}
                            >
                                <FiCheckCircle />
                            </motion.div>
                            <h3>Pesanan Telah Berhasil! 🎉</h3>
                            <p className="checkout__success-subtitle">Mohon Ditunggu</p>
                            <p>Terima kasih, <strong>{form.name}</strong>! Pesananmu sedang diproses dan akan segera dikirim ke alamatmu.</p>
                            <div className="checkout__success-detail">
                                <p><strong>Metode Bayar:</strong> {paymentMethods.find(m => m.id === form.paymentMethod)?.label}</p>
                                <p><strong>Total:</strong> {formatPrice(grandTotal)}</p>
                                <p><strong>Alamat:</strong> {form.address}</p>
                            </div>
                            <button className="btn btn--primary" onClick={handleClose}>
                                Kembali ke Menu
                            </button>
                        </motion.div>
                    ) : (
                        <form className="checkout__form" onSubmit={handleSubmit}>
                            {step === 1 ? (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="checkout__step"
                                >
                                    <div className="form-group">
                                        <label htmlFor="name">
                                            <FiUser /> Nama Lengkap
                                        </label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="Masukkan nama lengkap"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="phone">
                                            <FiPhone /> Nomor HP
                                        </label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="08xxxxxxxxxx"
                                            value={form.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="address">
                                            <FiMapPin /> Alamat Pengiriman
                                        </label>
                                        <textarea
                                            id="address"
                                            name="address"
                                            placeholder="Masukkan alamat lengkap"
                                            value={form.address}
                                            onChange={handleChange}
                                            rows="3"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="notes">📝 Catatan (opsional)</label>
                                        <input
                                            id="notes"
                                            name="notes"
                                            type="text"
                                            placeholder="Contoh: kurang manis, extra es"
                                            value={form.notes}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <button type="submit" className="btn btn--primary btn--block">
                                        Lanjut ke Pembayaran
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="checkout__step"
                                >
                                    <div className="checkout__summary">
                                        <h3>Ringkasan Pesanan</h3>
                                        {cart.map((item) => (
                                            <div key={item.id} className="checkout__summary-item">
                                                <span>
                                                    {item.emoji} {item.name} x{item.quantity}
                                                </span>
                                                <span>{formatPrice(item.price * item.quantity)}</span>
                                            </div>
                                        ))}
                                        <div className="checkout__summary-item">
                                            <span>🚚 Ongkos Kirim</span>
                                            <span>{formatPrice(deliveryFee)}</span>
                                        </div>
                                        <div className="checkout__summary-item checkout__summary-item--total">
                                            <span>Total</span>
                                            <strong>{formatPrice(grandTotal)}</strong>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>
                                            <FiCreditCard /> Metode Pembayaran
                                        </label>
                                        <div className="payment-methods">
                                            {paymentMethods.map((method) => (
                                                <label
                                                    key={method.id}
                                                    className={`payment-method ${form.paymentMethod === method.id
                                                        ? "payment-method--selected"
                                                        : ""
                                                        }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name="paymentMethod"
                                                        value={method.id}
                                                        checked={form.paymentMethod === method.id}
                                                        onChange={handleChange}
                                                    />
                                                    <span className="payment-method__icon">{method.icon}</span>
                                                    <div className="payment-method__info">
                                                        <strong>{method.label}</strong>
                                                        <small>{method.desc}</small>
                                                    </div>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <button type="submit" className="btn btn--primary btn--block">
                                        Konfirmasi Pesanan — {formatPrice(grandTotal)}
                                    </button>
                                </motion.div>
                            )}
                        </form>
                    )}

                    {/* Step indicator */}
                    {!orderSuccess && (
                        <div className="checkout__steps-indicator">
                            <div className={`step-dot ${step >= 1 ? "step-dot--active" : ""}`} />
                            <div className="step-line" />
                            <div className={`step-dot ${step >= 2 ? "step-dot--active" : ""}`} />
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};
export default Checkout;