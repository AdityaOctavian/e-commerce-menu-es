import { motion } from "framer-motion";

const features = [
    {
        cls: "about__card--1",
        emoji: "🧊",
        label: "Fresh Ice",
        desc: "Es batu segar",
        color: "#2dd4bf",
        gradient: "linear-gradient(135deg, rgba(45,212,191,0.2), rgba(45,212,191,0.05))",
        border: "rgba(45,212,191,0.35)",
        glow: "rgba(45,212,191,0.2)",
    },
    {
        cls: "about__card--2",
        emoji: "🍃",
        label: "Natural",
        desc: "Bahan alami",
        color: "#4ade80",
        gradient: "linear-gradient(135deg, rgba(74,222,128,0.2), rgba(74,222,128,0.05))",
        border: "rgba(74,222,128,0.35)",
        glow: "rgba(74,222,128,0.2)",
    },
    {
        cls: "about__card--3",
        emoji: "❤️",
        label: "Made with Love",
        desc: "Penuh cinta",
        color: "#f87171",
        gradient: "linear-gradient(135deg, rgba(248,113,113,0.2), rgba(248,113,113,0.05))",
        border: "rgba(248,113,113,0.35)",
        glow: "rgba(248,113,113,0.2)",
    },
    {
        cls: "about__card--4",
        emoji: "⚡",
        label: "Fast Delivery",
        desc: "Cepat & tepat",
        color: "#facc15",
        gradient: "linear-gradient(135deg, rgba(250,204,21,0.2), rgba(250,204,21,0.05))",
        border: "rgba(250,204,21,0.35)",
        glow: "rgba(250,204,21,0.2)",
    },
];

const About = () => {
    return (
        <section id="about" className="about">
            <div className="section-container">
                <div className="about__grid">
                    <motion.div
                        className="about__visual"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {features.map((f, i) => (
                            <motion.div
                                key={f.cls}
                                className={`about__card about__feature-card ${f.cls}`}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.4 }}
                                whileHover={{ scale: 1.06, y: -4 }}
                                style={{
                                    background: f.gradient,
                                    border: `1.5px solid ${f.border}`,
                                    boxShadow: `0 8px 24px ${f.glow}`,
                                }}
                            >
                                <div
                                    className="about__feature-icon-wrap"
                                    style={{ boxShadow: `0 0 20px ${f.glow}`, background: `${f.glow}` }}
                                >
                                    <span className="about__feature-emoji">{f.emoji}</span>
                                </div>
                                <p className="about__feature-label" style={{ color: f.color }}>
                                    {f.label}
                                </p>
                                <small className="about__feature-desc">{f.desc}</small>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        className="about__content"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <span className="section-badge">✨ Tentang Kami</span>
                        <h2 className="section-title">Kenapa Es Segar?</h2>
                        <p className="about__text">
                            Kami hadir dengan misi sederhana: menyajikan minuman dingin terbaik
                            yang dibuat dari bahan-bahan segar dan berkualitas. Setiap gelas
                            yang kami buat dikerjakan dengan penuh cinta dan perhatian.
                        </p>
                        <div className="about__stats">
                            <div className="about__stat">
                                <strong>500+</strong>
                                <span>Pelanggan Puas</span>
                            </div>
                            <div className="about__stat">
                                <strong>6+</strong>
                                <span>Varian Menu</span>
                            </div>
                            <div className="about__stat">
                                <strong>⭐ 4.9</strong>
                                <span>Rating</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
