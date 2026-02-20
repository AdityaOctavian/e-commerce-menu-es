import { FiInstagram, FiMessageCircle, FiMail, FiHeart } from "react-icons/fi";

const Footer = () => {
    return (
        <footer id="footer" className="footer">
            <div className="section-container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <h3>
                            <span className="navbar__logo-icon">🧊</span> Es Segar
                        </h3>
                        <p>Minuman dingin premium untuk menyegarkan harimu. Dibuat dengan cinta &amp; bahan berkualitas.</p>
                    </div>

                    <div className="footer__links">
                        <h4>Menu</h4>
                        <a href="#hero">Beranda</a>
                        <a href="#menu">Menu</a>
                        <a href="#about">Tentang</a>
                    </div>

                    <div className="footer__links">
                        <h4>Kontak</h4>
                        <a href="https://wa.me/6285707333106" target="_blank" rel="noreferrer">
                            <FiMessageCircle /> WhatsApp
                        </a>
                        <a href="https://instagram.com/aditmoonstar" target="_blank" rel="noreferrer">
                            <FiInstagram /> @aditmoonstar
                        </a>
                        <a href="mailto:viansorpelem123@gmail.com">
                            <FiMail /> viansorpelem123@gmail.com
                        </a>
                    </div>

                    <div className="footer__links">
                        <h4>Jam Buka</h4>
                        <p>Senin - Sabtu</p>
                        <p>09:00 - 21:00 WIB</p>
                        <p>Minggu: 10:00 - 20:00</p>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>
                        © 2026 Es Segar. Dibuat dengan <FiHeart className="footer__heart" /> di Indonesia.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
