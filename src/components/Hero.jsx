import { motion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";

const drinks = [
    {
        cls: "hero__drink--1",
        icon: "🥤",
        label: "Es Teler",
        color: "#ff6b9d",
        bg: "linear-gradient(135deg, rgba(255,107,157,0.25), rgba(255,107,157,0.05))",
        border: "rgba(255,107,157,0.4)",
        delay: 0,
    },
    {
        cls: "hero__drink--2",
        icon: "🧋",
        label: "Boba",
        color: "#c084fc",
        bg: "linear-gradient(135deg, rgba(192,132,252,0.25), rgba(192,132,252,0.05))",
        border: "rgba(192,132,252,0.4)",
        delay: 0.15,
    },
    {
        cls: "hero__drink--3",
        icon: "🍹",
        label: "Cocktail",
        color: "#fb923c",
        bg: "linear-gradient(135deg, rgba(251,146,60,0.25), rgba(251,146,60,0.05))",
        border: "rgba(251,146,60,0.4)",
        delay: 0.3,
    },
    {
        cls: "hero__drink--4",
        icon: "🥥",
        label: "Coconut",
        color: "#2dd4bf",
        bg: "linear-gradient(135deg, rgba(45,212,191,0.25), rgba(45,212,191,0.05))",
        border: "rgba(45,212,191,0.4)",
        delay: 0.45,
    },
];

const floatVariants = {
    animate: (i) => ({
        y: [0, -16, 0],
        rotate: [-2, 2, -2],
        transition: {
            duration: 3 + i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
        },
    }),
};

const Hero = () => {
    const scrollToMenu = () => {
        document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id="hero" className="hero">
            <div className="hero__bg">
                <div className="hero__blob hero__blob--1" />
                <div className="hero__blob hero__blob--2" />
                <div className="hero__blob hero__blob--3" />
            </div>

            <div className="hero__container">
                <motion.div
                    className="hero__content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="hero__badge">🧊 Segar &amp; Nikmat</span>
                    <h1 className="hero__title">
                        Minuman Dingin
                        <br />
                        <span className="hero__title-accent">Premium</span>
                    </h1>
                    <p className="hero__subtitle">
                        Nikmati kesegaran minuman pilihan terbaik kami. Dibuat dari bahan-bahan
                        segar berkualitas, diantar langsung ke tempatmu!
                    </p>
                    <div className="hero__cta">
                        <button className="btn btn--primary" onClick={scrollToMenu}>
                            Lihat Menu
                            <FiArrowDown className="btn__icon" />
                        </button>
                        <button
                            className="btn btn--ghost"
                            onClick={() =>
                                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                            }
                        >
                            Tentang Kami
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    className="hero__visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                >
                    <div className="hero__drinks">
                        {drinks.map((d, i) => (
                            <motion.div
                                key={d.cls}
                                className={`hero__drink-card ${d.cls}`}
                                custom={i}
                                variants={floatVariants}
                                animate="animate"
                                style={{
                                    background: d.bg,
                                    border: `1.5px solid ${d.border}`,
                                    boxShadow: `0 8px 32px ${d.border}, 0 0 0 1px ${d.border}`,
                                }}
                            >
                                <span className="hero__drink-emoji">{d.icon}</span>
                                <span className="hero__drink-label" style={{ color: d.color }}>
                                    {d.label}
                                </span>
                                <div className="hero__drink-glow" style={{ background: d.color }} />
                            </motion.div>
                        ))}

                        {/* Decorative floating bubbles */}
                        <div className="hero__bubble hero__bubble--1" />
                        <div className="hero__bubble hero__bubble--2" />
                        <div className="hero__bubble hero__bubble--3" />
                    </div>
                </motion.div>
            </div>

            <div className="hero__scroll-indicator" onClick={scrollToMenu}>
                <span>Scroll</span>
                <FiArrowDown />
            </div>
        </section>
    );
};

export default Hero;
