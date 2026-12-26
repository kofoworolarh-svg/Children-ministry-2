import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation, } from "react-router-dom";
import Home from "./Home";
import Gallery from "./Gallery";
import Quiz from "./Quiz";
import MyWelcomeGif from "./assets/WELCOME22.gif";
import ChurchLogo from "./assets/chruch-logo.png";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}
function App() {
  const [showWelcomeAlert, setShowWelcomeAlert] = useState(() => {
    return !sessionStorage.getItem("cm_seen_welcome");
  });
  const [particles, setParticles] = useState([]);

  const closeWelcomeAlert = () => {
    sessionStorage.setItem("cm_seen_welcome", "true");
    setShowWelcomeAlert(false);
  };

  useEffect(() => {
    if (!showWelcomeAlert) return;
    const emojis = ["⭐", "✨", "🌟", "🕊️", "💛", "🎉"];
    const generated = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: Math.random() * 100,
      delay: Math.random() * 1.5,
      duration: 2.5 + Math.random() * 2,
      size: 1.2 + Math.random() * 1.2,
    }));
    setParticles(generated);
  }, [showWelcomeAlert]);

  return (
    <Router>

      <ScrollToTop />
      {/* {showWelcomeAlert && (
        <div className="welcome-particles-container" aria-hidden="true">
          {particles.map((p) => (
            <span
              key={p.id}
              className="floating-particle"
              style={{
                left: `${p.left}%`,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
                fontSize: `${p.size}rem`,
              }}
            >
              {p.emoji}
            </span>
          ))}
        </div>
      )}

      {showWelcomeAlert && (
        <div className="gif-overlay" onClick={closeWelcomeAlert}>
          <div
            className="gif-modal bounce-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-x-btn"
              onClick={closeWelcomeAlert}
              aria-label="Close welcome alert"
            >
              ✕
            </button>

            <div className="top-media-banner">
              <img
                src={ChurchLogo}
                alt="CM Shining Star Logo"
                className="modal-logo"
              />
              <img
                src={MyWelcomeGif}
                alt="Welcome Children!"
                className="welcome-gif"
              />
            </div>

            <h2>Welcome to CM Shining Star!</h2>
            <p>
              Children Ministry of Cherubim &amp; Seraphim Movement Church,
              Zion (Ojodu Branch)
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "center",
                flexWrap: "wrap",
                marginTop: "12px",
              }}
            >
              <button
                className="close-action-btn"
                style={{ marginTop: 0 }}
                onClick={closeWelcomeAlert}
              >
                Let&apos;s Explore! ✨
              </button>
              <Link
                to="/quiz"
                className="close-action-btn"
                style={{
                  marginTop: 0,
                  backgroundColor: "#2B8CEE",
                  boxShadow: "0 4px 0 #1d4ed8",
                  textDecoration: "none",
                }}
                onClick={closeWelcomeAlert}
              >
                Play Quiz 🎮
              </Link>
            </div>
          </div>
        </div>
      )} */}

      <Routes>
        <Route
          path="/"
          element={<Home logo={ChurchLogo} welcomeGif={MyWelcomeGif} />}
        />
        <Route path="/gallery" element={<Gallery logo={ChurchLogo} />} />
        <Route path="/quiz" element={<Quiz logo={ChurchLogo} />} />
      </Routes>
    </Router>
  );
}

export default App;
