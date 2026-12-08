import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { GROUPED_SCRIPTURES } from "./scripturesData";
import ThemeIllustration from "./ThemeIllustration";
import "./Css/Home.css";


const HOMEPAGE_HIGHLIGHTS = [
    {
        title: "Joyful Worship",
        img: "imagesmain/photo4.jpg",
    },
    {
        title: "Sunday Bible Class",
        img: "imagesmain/photo11.png",
    },
    {
        title: "Shining Stars Together",
        img: "imagesmain/photo9.png",
    },
];

const HERO_IMAGES = [
    "imagesmain/photo1.jpg",
    "imagesmain/photo2.jpg",
    "imagesmain/photo3.jpg",
    "imagesmain/photo4.jpg",
    "imagesmain/photo5.jpg",
    "imagesmain/photo6.jpg",
    "imagesmain/photo7.jpg",
    "imagesmain/photo10.png",
];


export default function Home({ logo, welcomeGif }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showAllThemes, setShowAllThemes] = useState(false);
    const [heroBgIndex, setHeroBgIndex] = useState(0);

    // Changes the background picture every 4 seconds (4000ms)
    useEffect(() => {
        const timer = setInterval(() => {
            setHeroBgIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("reveal-visible");
                    }
                });
            },
            { threshold: 0.1 }
        );

        const cards = document.querySelectorAll(".reveal-card");
        cards.forEach((card) => observer.observe(card));
        return () => observer.disconnect();
    }, [showAllThemes, currentIndex]);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % GROUPED_SCRIPTURES.length);
    };

    const handlePrev = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? GROUPED_SCRIPTURES.length - 1 : prev - 1
        );
    };

    const visibleThemes = showAllThemes
        ? GROUPED_SCRIPTURES
        : [GROUPED_SCRIPTURES[currentIndex]];



    return (
        <div className="page-wrapper">
            {/* TOP BANNER WITH LOGO & WELCOMING GIF ABOVE ALL OTHER WORDS */}
            <div className="top-welcome-showcase">
                <img
                    src={logo}
                    alt="CM Shining Star Logo"
                    className="showcase-logo wiggle-hover"
                />
                <img
                    src={welcomeGif}
                    alt="Welcome Children GIF"
                    className="showcase-gif"
                />
            </div>

            {/* HEADER / NAVBAR */}
            <header className="navbar">
                <div className="navbar-container">
                    <div className="brand">
                        <img src={logo} alt="CM Shining Star" className="brand-logo-img" />
                        <div>
                            <h1 className="brand-title">CM Shining Star</h1>
                            <span className="brand-subtitle">
                                C&amp;S Movement Church, Zion (Ojodu)
                            </span>
                        </div>
                    </div>

                    <nav className="nav-links">
                        <a href="#about">About Us</a>
                        <a href="#promises">Bible Promises</a>
                        <Link to="/gallery">Gallery 📸</Link>
                        <a href="#visit">Service &amp; Map</a>
                    </nav>

                    <Link to="/gallery" className="btn-accent">
                        View Gallery ✨
                    </Link>
                </div>
            </header>

            {/* MAIN CONTENT */}
            <main className="main-content">
                {/* HERO STATEMENT */}
                {/* HERO SECTION WITH FULL BACKGROUND SLIDESHOW & READABLE OVERLAY */}
                <section
                    className="hero-banner hero-bg-slider reveal-card"
                    style={{
                        backgroundSize: `cover`, backgroundPosition: `center`,
                        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.68), rgba(220, 229, 253, 0.72)), url(${HERO_IMAGES[heroBgIndex]})`,
                    }}
                >
                    <span className="hero-badge">
                        Children Ministry • Cherubim &amp; Seraphim Movement Church, Zion
                        (Ojodu)
                    </span>

                    <h2>Welcome to CM Shining Star! ✨</h2>

                    <p>
                        This is a hub that uses the knowledge of God&apos;s Word and Power
                        to train up children who will love God, have godly character, be
                        diligent and skillful, and shine forth as Light in every facet of
                        life.
                    </p>

                    <div className="hero-buttons">
                        <a href="#promises" className="btn-accent">
                            Today&apos;s Bible Promise 📖
                        </a>
                        <Link to="/gallery" className="btn-primary-outline">
                            Visit Photo Gallery 📸
                        </Link>
                    </div>

                    {/* Clickable Dots to Switch Background Manually */}
                    <div className="hero-bg-dots">
                        {HERO_IMAGES.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setHeroBgIndex(idx)}
                                className={
                                    idx === heroBgIndex ? "hero-bg-dot active" : "hero-bg-dot"
                                }
                                aria-label={`Slide ${idx + 1}`}
                            />
                        ))}
                    </div>
                </section>


                <div className="card-t">

                    <a href="mailto:kofoworolarh@gmail.com" className="testin">Contact-page-creator</a>
                </div>

                {/* HOMEPAGE PHOTO HIGHLIGHTS */}
                <section className="home-photos-section reveal-card">
                    <h2 className="section-heading">📸 Life at CM Shining Star</h2>
                    <p className="who-we-are-sub">
                        Moments of worship, learning, and fun in God&apos;s presence!
                    </p>
                    <div className="home-photos-grid">
                        {HOMEPAGE_HIGHLIGHTS.map((photo, index) => (
                            <div key={index} className="home-photo-card">
                                <img src={photo.img} alt={photo.title} />
                                <span>{photo.title}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: "center", marginTop: "18px" }}>
                        <Link to="/gallery" className="btn-primary-outline">
                            See More Photos in Gallery ➔
                        </Link>
                    </div>
                </section>

                {/* INTERACTIVE BIBLE VERSES (SHOWS 1 SET + SEE MORE BUTTON) */}
                <section id="promises" className="promises-section reveal-card">
                    <h2 className="section-heading">
                        📖 God&apos;s Word &amp; Promises For You
                    </h2>
                    <p className="who-we-are-sub">
                        {showAllThemes
                            ? "Showing all 12 scripture themes!"
                            : `Theme ${currentIndex + 1} of ${GROUPED_SCRIPTURES.length} — Click Next or See More!`}
                    </p>

                    {/* Interactive Next / Prev Controls when viewing 1 set */}
                    {!showAllThemes && (
                        <div className="verse-slider-controls">
                            <button className="btn-primary-outline" onClick={handlePrev}>
                                ⬅ Previous Theme
                            </button>
                            <button className="btn-accent" onClick={handleNext}>
                                Next Theme ➡
                            </button>
                        </div>
                    )}

                    <div
                        className={
                            showAllThemes ? "grouped-verses-grid" : "single-featured-verse"
                        }
                    >
                        {visibleThemes.map((group, idx) => (
                            <div key={idx} className="theme-verse-card featured-pop">
                                <div className="theme-card-top">
                                    <ThemeIllustration type={group.illustration} />
                                    <h3>{group.category}</h3>
                                </div>

                                <div className="theme-verses-list">
                                    {group.verses.map((v, vIdx) => (
                                        <div key={vIdx} className="single-verse-item">
                                            <span className="verse-topic-badge">
                                                {v.title} — <strong>{v.ref}</strong>
                                            </span>
                                            <p>&ldquo;{v.text}&rdquo;</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* SEE MORE / SHOW LESS BUTTON */}
                    <div className="see-more-wrapper">
                        <button
                            className="btn-accent see-more-btn"
                            onClick={() => setShowAllThemes(!showAllThemes)}
                        >
                            {showAllThemes
                                ? "Show Just 1 Theme at a Time 🔼"
                                : `See More Bible Promises (All ${GROUPED_SCRIPTURES.length} Sets) ✨`}
                        </button>
                    </div>
                </section>

                {/* ABOUT, VISION, MISSION & CORE VALUES */}
                <section id="about" className="about-section reveal-card">
                    <h2 className="section-heading">WHO WE ARE</h2>
                    <p className="who-we-are-sub">
                        Children Ministry of Cherubim and Seraphim Movement Church, Zion
                        (City of Church Branch, Ojodu).
                    </p>

                    <div className="cards-grid two-col">
                        <div className="info-card">
                            <h3>🔭 Vision Statement</h3>
                            <p>
                                To raise children who grow up to become champions in all that
                                pertain to Life and Godliness.
                            </p>
                        </div>

                        <div className="info-card">
                            <h3>🎯 Mission Statement</h3>
                            <p>
                                To use the knowledge of God&apos;s Word and Power to train up
                                children who will love God, have godly character, be diligent
                                and skillful, and shine forth as Light in every facet of life.
                            </p>
                        </div>
                    </div>

                    <div className="values-wrapper">
                        <h3>Our Core Values</h3>
                        <div className="values-list">
                            <span className="value-pill">⭐ DISCIPLINE</span>
                            <span className="value-pill">🏆 EXCELLENCE</span>
                            <span className="value-pill">🙏 GOD FEARING</span>
                            <span className="value-pill">🎨 CREATIVE</span>
                        </div>
                    </div>
                </section>

                {/* WHAT TO EXPECT & WHAT TO WEAR */}
                <section id="expect" className="cards-grid two-col reveal-card">
                    <div className="info-card">
                        <h3>🎉 What to Expect</h3>
                        <ul className="styled-list">
                            <li>🎶 Undiluted Worship</li>
                            <li>🤝 Fellowship with other Godly children</li>
                            <li>📖 Quality Teaching</li>
                        </ul>
                    </div>

                    <div className="info-card">
                        <h3>👕 What to Wear</h3>
                        <ul className="styled-list">
                            <li>🤍 White garment and girdle</li>
                            <li>✨ Modest apparel (Godly attire)</li>
                        </ul>
                    </div>
                </section>

                {/* SERVICE TIMES, ADDRESS & GOOGLE MAP */}
                {/* SERVICE TIMES, ADDRESS & GOOGLE MAP */}
                <section id="visit" className="yellow-box visit-box reveal-card">
                    <h2 className="visit-heading">⛪ Service Times &amp; Location</h2>

                    <div className="visit-grid">
                        <div className="visit-details">
                            <div className="schedule-block">
                                <h4>📅 General Sundays</h4>
                                <p>
                                    <strong>Main Service:</strong> 9:00 AM – 10:30 AM
                                </p>
                                <p>
                                    <strong>Class:</strong> 10:30 AM – 12:00 PM
                                </p>
                            </div>

                            <div className="schedule-block">
                                <h4>🕊️ Every First Sunday of the Month</h4>
                                <p>
                                    <strong>Class:</strong> 9:00 AM – 10:30 AM
                                </p>
                                <p>
                                    <strong>Fasting &amp; Prayer:</strong> 10:30 AM – 12:00 PM
                                </p> <br />
                                <p>
                                    <strong> NOTE- </strong>You are expected to fast till 12:00 PM
                                </p>
                            </div>

                            <div className="schedule-block">
                                <h4>📍 Our Address</h4>
                                <p>
                                    Rehoboth Hall, 26, Baale Street off Adebowale Street, Ojodu
                                    Berger, Lagos.
                                </p>
                            </div>
                        </div>

                        <div className="map-container">
                            <iframe
                                title="CM Shining Star Google Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.005530470732!2d3.3600266999999993!3d6.646233399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b938cbc71db6b%3A0x39e1f28f88690d12!2s26%20Baale%20St%2C%20Ojodu%2C%20101233%2C%20Lagos!5e0!3m2!1sen!2sng!4v1783077430144!5m2!1sen!2sng"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>
                </section>
            </main>

            {/* FOOTER */}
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

                    <div class="footer-bottom">
                        <p class="text-center">© 2026 Engr. Kofoworola. All rights reserved</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
