import { Link } from "react-router-dom";
export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <h3>CM Shining Star</h3>
                <p>
                    Children Ministry of Cherubim and Seraphim Movement Church, Zion
                    (Ojodu Branch)
                </p>

                <div className="social-links">
                    <a
                        href="https://www.facebook.com/share/1LkFoQR2kM/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn"
                    >
                        📘 Facebook Page
                    </a>
                    <a
                        href="https://www.instagram.com/childrenministrycsmcojodu?igsh=ZDMwbDUzYzg4Z2dr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn"
                    >
                        📸 Instagram
                    </a>
                    <a
                        href="mailto:zionchildrenministrycsmcojodu@gmail.com"
                        className="social-btn"
                    >
                        ✉️ Email Us
                    </a>
                </div>

                <div className="social-links">
                    <Link to="/" className="social-btn">
                        Home 🏠
                    </Link>
                    <Link to="/gallery" className="social-btn">
                        Photo Gallery 📸
                    </Link>
                    <Link to="/quiz" className="social-btn">
                        Bible Quiz 🎮
                    </Link>
                    
                </div>

                <div className="footer-bottom-bar">
                    &copy; {new Date().getFullYear()} CM Shining Star • Built with ❤️ by{" "}
                    <a
                        href="mailto:kofoworolarh@gmail.com"
                        className="creator-email-link"
                    >
                        Kofoworola
                    </a>
                </div>
            </div>
        </footer>
    );
}
