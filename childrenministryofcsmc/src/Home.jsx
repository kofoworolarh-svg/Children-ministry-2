import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PhotoHighlights from "./components/PhotoHighlights";
import BiblePromises from "./components/BiblePromises";
import AboutValues from "./components/AboutValues";
import Leadership from "./components/Leadership";
import VisitLocation from "./components/VisitLocation";
import Footer from "./components/Footer";
import "./Css/Home.css";
import StarBackground from "./components/StarBackground";

export default function Home({ logo }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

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
  }, []);

  return (
    <div className="page-wrapper">
      <StarBackground />
      <Header logo={logo} />

      <main className="main-content">
        <Hero />
        <PhotoHighlights />
        <div id="promises" style={{ scrollMarginTop: "90px" }}>
          <BiblePromises />
        </div>
        <div id="about" style={{ scrollMarginTop: "90px" }}>
          <AboutValues />
        </div>
        <div id="leadership" style={{ scrollMarginTop: "90px" }}>
          <Leadership />
        </div>
        <div id="visit" style={{ scrollMarginTop: "90px" }}>
          <VisitLocation />
        </div>
      </main>

      <Footer />
    </div>
  );
}
