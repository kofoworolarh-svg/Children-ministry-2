import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const HERO_IMAGES = [
  "/imagesmain/photo1.jpg",
  "/imagesmain/photo2.jpg",
  "/imagesmain/photo3.jpg",
  "/imagesmain/photo4.jpg",
  "/imagesmain/photo5.jpg",
  "/imagesmain/photo6.jpg",
  "/imagesmain/photo7.jpg",
  "/imagesmain/photo10.png",
];

export default function Hero() {
  const [heroBgIndex, setHeroBgIndex] = useState(0);

  useEffect(() => {
    HERO_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroBgIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-banner hero-light-slider reveal-card">
      {/* Stacked background slides for seamless crossfade */}
      <div className="hero-slides-bg" aria-hidden="true">
        {HERO_IMAGES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`hero-slide-img ${idx === heroBgIndex ? "active" : ""}`}
          />
        ))}
        <div className="hero-slide-tint" />
      </div>

      <div className="hero-content-layer">
        <span className="hero-badge">
          Children Ministry • Cherubim &amp; Seraphim Movement Church, Zion (Ojodu)
        </span>

        <h2 className="hero-content-h2">Welcome to CM Shining Star! ✨</h2>

        <p>
          This is a hub that uses the knowledge of God&apos;s Word and Power to
          train up children who will love God, have godly character, be diligent
          and skillful, and shine forth as Light in every facet of life.
        </p>

        <div className="hero-buttons">
          <Link to="/quiz" className="btn-accent">
            Play Bible Quiz 🎮
          </Link>
          <a href="#promises" className="btn-primary-solid">
            Today&apos;s Bible Promise 📖
          </a>
          <Link to="/gallery" className="btn-primary-outline">
            Photo Gallery 📸
          </Link>
        </div>

        <div className="hero-bg-dots">
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setHeroBgIndex(idx)}
              className={idx === heroBgIndex ? "hero-bg-dot active" : "hero-bg-dot"}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
