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
   {
    id: 5,
    title: "Children's Choir Ministration",
    caption: "Singing praises unto Jesus with cheerful hearts.",
    image: "imagesmain/photo15.png",
  },
  {
    id: 6,
    title: "First Sunday Fasting & Prayer",
    caption: "Seeking God early in the days of our youth.",
    image: "imagesmain/photo6.jpg",
  },
  {
    id: 7,
    title: "Sermon",
    caption: "Hiding God's Word in our hearts so we shine as light.",
    image: "imagesmain/photo14.png",
  },
  {
    id: 8,
    title: "Children's Harvest & Thanksgiving",
    caption: "Celebrating God's goodness together at Zion Ojodu.",
    image: "imagesmain/photo16.png",
  },
  {
    id: 9,
    title: "Teachers & Little Cherubs",
    caption: "Dedicated teachers guiding children in the way of the Word.",
    image: "imagesmain/photo10.png",
  },
  {
    id: 10,
    title: "Bible Quiz & Sword Drill",
    caption: "Sharpening our knowledge of the Scriptures together.",
    image: "imagesmain/photo21.png",
  },
  {
    id: 11,
    title: "Drama & Choreography Ministration",
    caption: "Using our creative talents to share the message of Christ.",
    image: "imagesmain/photo17.png",
  },
  {
    id: 12,
    title: "Fellowship & Smiling Faces",
    caption: "Building godly friendships in love and unity.",
    image: "imagesmain/photo20.png",
  },
  {
    id: 13,
    title: "Special Children's Day Celebration",
    caption: "Raising champions in all that pertains to life and godliness.",
    image: "imagesmain/photo19.png",
  },
  {
    id: 14,
    title: "Prayer & Intercession Time",
    caption: "Bringing our requests to God with thanksgiving.",
    image: "imagesmain/photo7.jpg",
  },
  {
    id: 15,
    title: "CM Shining Star Family",
    caption: "Cherubim & Seraphim Movement Church, Zion (Ojodu Branch).",
    image: "imagesmain/photo18.png",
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
