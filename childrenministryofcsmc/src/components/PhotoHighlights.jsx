import { Link } from "react-router-dom";

const HOMEPAGE_HIGHLIGHTS = [
    {
        title: "Joyful Worship",
        img: "imagesmain/photo4.jpg",
    },
    {
        title: "Sunday Bible Class",
        img: "imagesmain/photo11.png",
    },
    {
        title: "Shining Stars Together",
        img: "imagesmain/photo9.png",
    },
];
export default function PhotoHighlights() {
  return (
    <section className="home-photos-section reveal-card">
      <h2 className="section-heading">📸 Life at CM Shining Star</h2>
      <p className="who-we-are-sub">
        Moments of worship, learning, and fun in God&apos;s presence!
      </p>

      <div className="home-photos-grid">
        {HOMEPAGE_HIGHLIGHTS.map((photo, index) => (
          <div key={index} className="home-photo-card">
            <img src={photo.img} alt={photo.title} />
            <span>{photo.title}</span>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "18px" }}>
        <Link to="/gallery" className="btn-primary-outline">
          See More Photos in Gallery ➔
        </Link>
      </div>
    </section>
  );
}
