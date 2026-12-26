import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Heart,
  Users,
  BookOpen,
  Camera,
  MapPin,
  Gamepad2,
} from "lucide-react";

const HOME_SECTIONS = ["promises", "about", "leadership", "visit"];

export default function Header({ logo }) {
  const { pathname, hash } = useLocation();
  const isHome = pathname === "/";
  const [scrolledSection, setScrolledSection] = useState("#promises");

  useEffect(() => {
    if (!isHome) return;

    if (hash) {
      setScrolledSection(hash);
    }

    const handleScroll = () => {
      const triggerY = window.scrollY + 220;

      const sections = HOME_SECTIONS.map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return {
          id,
          top: el.getBoundingClientRect().top + window.scrollY,
        };
      })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      let current = sections[0] ? `#${sections[0].id}` : "#promises";

      for (const section of sections) {
        if (section.top <= triggerY) {
          current = `#${section.id}`;
        }
      }

      setScrolledSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, hash]);

  const sectionClass = (target) =>
    isHome && scrolledSection === target ? "active-nav-link" : "";

  const closeMenu = () => {
    const toggle = document.getElementById("menu-toggle");
    if (toggle) toggle.checked = false;
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link
          to="/"
          className="brand"
          style={{ textDecoration: "none" }}
          onClick={closeMenu}
        >
          <img src={logo} alt="CM Shining Star" className="brand-logo-img" />
          <div>
            <h1 className="brand-title">CM Shining Star</h1>
            <span className="brand-subtitle">
              C&amp;S Movement Church, Zion (Ojodu)
            </span>
          </div>
        </Link>

        <nav className="desktop-nav-links">
          <Link to="/#promises" className={sectionClass("#promises")}>
            <BookOpen size={18} strokeWidth={2.5} /> Bible Promises
          </Link>
          <Link to="/#about" className={sectionClass("#about")}>
            <Heart size={18} strokeWidth={2.5} /> About Us
          </Link>
          <Link to="/#leadership" className={sectionClass("#leadership")}>
            <Users size={18} strokeWidth={2.5} /> Leadership &amp; Admin
          </Link>
          <Link
            to="/gallery"
            className={pathname === "/gallery" ? "active-nav-link" : ""}
          >
            <Camera size={18} strokeWidth={2.5} /> Gallery
          </Link>
          <Link to="/#visit" className={sectionClass("#visit")}>
            <MapPin size={18} strokeWidth={2.5} /> Service &amp; Map
          </Link>
        </nav>

        <Link
          to="/quiz"
          className={`btn-accent mobile-quiz-btn ${
            pathname === "/quiz" ? "active-quiz-btn" : ""
          }`}
          onClick={closeMenu}
        >
          <Gamepad2 size={18} strokeWidth={2.5} /> Play Quiz
        </Link>

        <div className="mobile-css-menu">
          <input type="checkbox" id="menu-toggle" className="menu-checkbox" />

          <label
            htmlFor="menu-toggle"
            className="menu-btn"
            aria-label="Toggle menu"
          >
            <span className="line"></span>
            <span className="line"></span>
            <span className="line"></span>
          </label>

          <ul className="nav-links">
            <li>
              <Link
                to="/#promises"
                className={sectionClass("#promises")}
                onClick={closeMenu}
              >
                <BookOpen size={18} strokeWidth={2.5} /> Bible Promises
              </Link>
            </li>
            <li>
              <Link
                to="/#about"
                className={sectionClass("#about")}
                onClick={closeMenu}
              >
                <Heart size={18} strokeWidth={2.5} /> About Us
              </Link>
            </li>
            <li>
              <Link
                to="/#leadership"
                className={sectionClass("#leadership")}
                onClick={closeMenu}
              >
                <Users size={18} strokeWidth={2.5} /> Leadership &amp; Admin
              </Link>
            </li>
            <li>
              <Link
                to="/gallery"
                className={pathname === "/gallery" ? "active-nav-link" : ""}
                onClick={closeMenu}
              >
                <Camera size={18} strokeWidth={2.5} /> Gallery
              </Link>
            </li>
            <li>
              <Link
                to="/#visit"
                className={sectionClass("#visit")}
                onClick={closeMenu}
              >
                <MapPin size={18} strokeWidth={2.5} /> Service &amp; Map
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
