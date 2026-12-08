// import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
// import Home from "./Home"
// import { useState, useEffect } from "react";
// import MyWelcomeGif from "./assets/WELCOME22.gif"

// function App() {

//   const [showWelcomeAlert, setShowWelcomeAlert] = useState(true);

//   return (
//     <>
//       <div className="app-container">
//         {/* Your Welcome GIF Alert */}
//         {showWelcomeAlert && (
//           <div className="gif-overlay">
//             <div className="gif-modal">
//               {/* Top-right X close button */}
//               <button
//                 className="close-x-btn"
//                 onClick={() => setShowWelcomeAlert(false)}
//                 aria-label="Close alert"
//               >
//                 ✕
//               </button>

//               <img src={MyWelcomeGif} alt="Welcome!" className="welcome-gif" width={"100px"} height={"100px"} />

//               <h2>Welcome C&S Little Cherubs!</h2>
//               <p>We are so happy to have you here today!</p>

//               {/* Bottom action close button */}
//               <button
//                 className="close-action-btn"
//                 onClick={() => setShowWelcomeAlert(false)}
//               >
//                 Let's Explore!
//               </button>
//             </div>
//           </div>
//         )}
//       </div>



//       <Router>

//         <Routes>
//           <Route path="/" element={<Home />} />
//         </Routes>
//       </Router>
//     </>
//   );
// }

// export default App;

import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Gallery from "./Gallery";
import MyWelcomeGif from "./assets/WELCOME22.gif";
import ChurchLogo from "./assets/chruch-logo.png"; // Update extension (.png/.jpg) if needed
import "./App.css";

function App() {
  const [showWelcomeAlert, setShowWelcomeAlert] = useState(true);
  const [particles, setParticles] = useState([]);

  // JavaScript Welcome Animation: Generates 28 floating stars & sparkles on load
  useEffect(() => {
    const emojis = ["⭐", "✨", "🌟", "🕊️", "💛", "🎉"];
    const generated = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: Math.random() * 100, // Random horizontal position (%)
      delay: Math.random() * 1.5, // Staggered start time (s)
      duration: 2.5 + Math.random() * 2, // Speed (s)
      size: 1.2 + Math.random() * 1.2, // Size (rem)
    }));
    setParticles(generated);
  }, []);

  return (
    <>
      {/* JAVASCRIPT FLOATING WELCOME PARTICLES */}
      {showWelcomeAlert && (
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

      {/* WELCOME MODAL WITH LOGO & GIF ABOVE ALL OTHER WORDS */}
      {showWelcomeAlert && (
        <div className="gif-overlay">
          <div className="gif-modal bounce-in">
            <button
              className="close-x-btn"
              onClick={() => setShowWelcomeAlert(false)}
              aria-label="Close welcome alert"
            >
              ✕
            </button>

            {/* PICTURES AT THE VERY TOP ABOVE ALL WORDS */}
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

            <button
              className="close-action-btn"
              onClick={() => setShowWelcomeAlert(false)}
            >
              Let&apos;s Shine! ✨
            </button>
          </div>
        </div>
      )}

      <Router>
        <Routes>
          <Route
            path="/"
            element={<Home logo={ChurchLogo} welcomeGif={MyWelcomeGif} />}
          />
          <Route path="/gallery" element={<Gallery logo={ChurchLogo} />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
