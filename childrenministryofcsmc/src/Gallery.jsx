import { useState } from "react";
import { Link } from "react-router-dom";
import "./Css/Home.css";

// Replace these sample imports with your actual photos in src/assets/
// Example: import photo1 from "./assets/sunday1.jpg";
const GALLERY_PHOTOS = [
  {
    id: 1,
    title: "Sunday Worship & Praise",
    caption: "Undiluted worship with our Shining Stars!",
    image: "imagesmain/photo5.jpg",
  },
  {
    id: 2,
    title: "Bible Study Class",
    caption: "Learning God's Word with joy and discipline.",
    image: "imagesmain/photo11.png",
  },
  {
    id: 3,
    title: "Children's Special Sunday",
    caption: "Dressed in our white garments and girdles!",
    image: "imagesmain/photo12.jpg",
  },
  {
    id: 4,
    title: "Creative & Fun Activities",
    caption: "Growing in skill, character, and fellowship.",
    image: "imagesmain/photo13.png",
  },
];

export default function Gallery({ logo }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <div className="page-wrapper">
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
            <Link to="/">Home</Link>
            <Link to="/gallery" className="active-link">
              Gallery 📸
            </Link>
          </nav>

          <Link to="/" className="btn-accent">
            ← Back Home
          </Link>
        </div>
      </header>

      <main className="main-content">
        <section className="hero-banner">
          <span className="hero-badge">Our Memories &amp; Moments ✨</span>
          <h2>CM Shining Star Photo Gallery 📸</h2>
          <p>
            Click on any picture below to view it bigger! See how we worship,
            learn, and shine for Jesus at Zion Ojodu.
          </p>
        </section>

        <section className="gallery-grid">
          {GALLERY_PHOTOS.map((item) => (
            <div
              key={item.id}
              className="gallery-card"
              onClick={() => setSelectedPhoto(item)}
            >
              <img src={item.image} alt={item.title} className="gallery-img" />
              <div className="gallery-info">
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Lightbox Popup when a child clicks a photo */}
      {selectedPhoto && (
        <div className="gif-overlay" onClick={() => setSelectedPhoto(null)}>
          <div
            className="gif-modal bounce-in"
            style={{ maxWidth: "620px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-x-btn"
              onClick={() => setSelectedPhoto(null)}
            >
              ✕
            </button>
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              style={{ width: "100%", borderRadius: "16px", marginBottom: "12px" }}
            />
            <h2>{selectedPhoto.title}</h2>
            <p>{selectedPhoto.caption}</p>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-content">
          <h3>CM Shining Star</h3>
          <p>
            Children Ministry of Cherubim and Seraphim Movement Church, Zion
            (Ojodu Branch)
          </p>
        </div>
      </footer>
    </div>
  );
}
