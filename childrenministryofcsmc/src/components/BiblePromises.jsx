import { useEffect, useMemo, useState } from "react";
import { GROUPED_SCRIPTURES } from "../scripturesData";
import ThemeIllustration from "../ThemeIllustration";

function getDayNumber() {
  const now = new Date();
  const utcMidnight = Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );
  return Math.floor(utcMidnight / 86400000);
}

function msUntilNextMidnight() {
  const now = new Date();
  const tomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    1
  );
  return tomorrow.getTime() - now.getTime();
}

export default function BiblePromises() {
  const allVerses = useMemo(
    () =>
      GROUPED_SCRIPTURES.flatMap((group) =>
        group.verses.map((verse) => ({
          ...verse,
          category: group.category,
          illustration: group.illustration,
        }))
      ),
    []
  );

  const [verseIndex, setVerseIndex] = useState(
    () => getDayNumber() % Math.max(1, allVerses.length)
  );
  const [showAllThemes, setShowAllThemes] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVerseIndex(getDayNumber() % Math.max(1, allVerses.length));
    }, msUntilNextMidnight());
    return () => clearTimeout(timer);
  }, [verseIndex, allVerses.length]);

  const todayVerse = allVerses[verseIndex];
  const todayLabel = new Date().toLocaleDateString("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="promises-section reveal-card">
      <h2 className="section-heading">Today&apos;s Bible Promise 📖</h2>
      <p className="who-we-are-sub">
        {showAllThemes
          ? `Showing all ${GROUPED_SCRIPTURES.length} scripture themes!`
          : `${todayLabel} • Updates automatically every 24 hours`}
      </p>

      {!showAllThemes && todayVerse && (
        <div className="single-featured-verse">
          <div className="theme-verse-card featured-pop">
            <div className="theme-card-top">
              <ThemeIllustration type={todayVerse.illustration} />
              <h3>{todayVerse.category}</h3>
            </div>

            <div className="single-verse-item">
              <span className="verse-topic-badge">
                {todayVerse.title} — <strong>{todayVerse.ref}</strong>
              </span>
              <p>&ldquo;{todayVerse.text}&rdquo;</p>
            </div>
          </div>
        </div>
      )}

      {/* {showAllThemes && (
        <div className="grouped-verses-grid">
          {GROUPED_SCRIPTURES.map((group, idx) => (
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
      )}

      <div className="see-more-wrapper">
        <button
          type="button"
          className="btn-accent see-more-btn"
          onClick={() => setShowAllThemes(!showAllThemes)}
        >
          {showAllThemes
            ? "Show Today's Promise Only 🔼"
            : `See More Bible Promises (All ${GROUPED_SCRIPTURES.length} Sets) ✨`}
        </button>
      </div> */}
    </section>
  );
}
