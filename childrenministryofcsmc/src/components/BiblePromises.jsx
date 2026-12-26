import { useState } from "react";
import { GROUPED_SCRIPTURES } from "../scripturesData";
import ThemeIllustration from "../ThemeIllustration";

export default function BiblePromises() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAllThemes, setShowAllThemes] = useState(false);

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
    <section className="promises-section reveal-card">
      <h2 className="section-heading">📖 God&apos;s Word &amp; Promises For You</h2>
      <p className="who-we-are-sub">
        {showAllThemes
          ? "Showing all 12 scripture themes!"
          : `Theme ${currentIndex + 1} of ${GROUPED_SCRIPTURES.length} — Click Next or See More!`}
      </p>

      {!showAllThemes && (
        <div className="verse-slider-controls">
          <button type="button" className="btn-primary-outline" onClick={handlePrev}>
            ⬅ Previous Theme
          </button>
          <button type="button" className="btn-accent" onClick={handleNext}>
            Next Theme ➡
          </button>
        </div>
      )}

      <div className={showAllThemes ? "grouped-verses-grid" : "single-featured-verse"}>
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

      <div className="see-more-wrapper">
        <button
          type="button"
          className="btn-accent see-more-btn"
          onClick={() => setShowAllThemes(!showAllThemes)}
        >
          {showAllThemes
            ? "Show Just 1 Theme at a Time 🔼"
            : `See More Bible Promises (All ${GROUPED_SCRIPTURES.length} Sets) ✨`}
        </button>
      </div>
    </section>
  );
}
