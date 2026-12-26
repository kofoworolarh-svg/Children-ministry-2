export default function AboutValues() {
  return (
    <>
      <section className="about-section reveal-card">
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
              children who will love God, have godly character, be diligent and
              skillful, and shine forth as Light in every facet of life.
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
    </>
  );
}
