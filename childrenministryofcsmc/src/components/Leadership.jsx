import { useState } from "react";

const LEADERS = [
  {
    id: 1,
    name: "Snr/Sp/M/I/I/ M.A. Fayomi.",
    post: "Leader In-Charge",
    image: "/imagesmain/leader1.png",
  },
  {
    id: 2,
    name: "Special Apostle P.O. Oshinloye",
    post: "Supervising Elder",
    image: "/imagesmain/leader2.png",
  },
  {
    id: 3,
    name: " M/S/A PASTOR OLUWAKAYODE SOLOMON AJUMOBI",
    post: "Shepherd of Youths",
    image: "/imagesmain/leader3.png",
  },
  {
    id: 4,
    name: "S/L/L Abiola Adeniyi",
    post: "Children Ministry Coordinator",
    image: "/imagesmain/leader4.png",
  },
  {
    id: 5,
    name: "Brother Femi Oshinloye",
    post: "Head Teacher",
    image: "/imagesmain/leader5.png",
  },
];

export default function Leadership() {
  const [selectedLeader, setSelectedLeader] = useState(null);

  return (
    <section className="leadership-section reveal-card">
      <h2 className="section-heading">👑 Leadership &amp; Administration</h2>
      <p className="who-we-are-sub">
        Click on any leader&apos;s box to view their photo larger!
      </p>

      <div className="leaders-grid">
        {LEADERS.map((leader) => (
          <div
            key={leader.id}
            className="leader-box-card"
            onClick={() => setSelectedLeader(leader)}
          >
            <img
              src={leader.image}
              alt={leader.name}
              className="leader-box-img"
            />
            <div className="leader-box-info">
              <h3>{leader.name}</h3>
              <span className="leader-post">{leader.post}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedLeader && (
        <div className="gif-overlay" onClick={() => setSelectedLeader(null)}>
          <div
            className="gif-modal bounce-in"
            style={{ maxWidth: "480px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="close-x-btn"
              onClick={() => setSelectedLeader(null)}
              aria-label="Close"
            >
              ✕
            </button>
            <img
              src={selectedLeader.image}
              alt={selectedLeader.name}
              style={{
                width: "100%",
                maxHeight: "340px",
                objectFit: "cover",
                objectPosition: "center 15%",
                aspectRatio: "4 / 5",
                borderRadius: "18px",
                border: "4px solid #FFD13B",
                marginBottom: "14px",
              }}
            />
            <h2>{selectedLeader.name}</h2>
            <span className="leader-post" style={{ fontSize: "1rem" }}>
              {selectedLeader.post}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
