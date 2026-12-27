export default function VisitLocation() {
  const mapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.005530470732!2d3.3600266999999993!3d6.646233399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b938cbc71db6b%3A0x39e1f28f88690d12!2s26%20Baale%20St%2C%20Ojodu%2C%20101233%2C%20Lagos!5e0!3m2!1sen!2sng!4v1783077430144!5m2!1sen!2sng";

  const directionsUrl = new URL("/maps/dir/",  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.005530470732!2d3.3600266999999993!3d6.646233399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b938cbc71db6b%3A0x39e1f28f88690d12!2s26%20Baale%20St%2C%20Ojodu%2C%20101233%2C%20Lagos!5e0!3m2!1sen!2sng!4v1783077430144!5m2!1sen!2sng");
directionsUrl.searchParams.set("api", "1");
directionsUrl.searchParams.set("destination", "6.6462334,3.3600267");


  return (
    <section className="yellow-box visit-box reveal-card">
      <h2 className="visit-heading">⛪ Service Times &amp; Location</h2>

      <div className="visit-grid">
        <div className="visit-details">
          <div className="schedule-block">
            <h4>📅 General Sundays</h4>
            <p>
              <strong>Main Service:</strong> 9:00 AM – 10:30 AM
            </p>
            <p>
              <strong>Class:</strong> 10:30 AM – 12:00 PM
            </p>
          </div>

          <div className="schedule-block">
            <h4>🕊️ Every First Sunday of the Month</h4>
            <p>
              <strong>Class:</strong> 9:00 AM – 10:30 AM
            </p>
            <p>
              <strong>Fasting &amp; Prayer:</strong> 10:30 AM – 12:00 PM
            </p>
            <span className="fasting-note-badge">
              ⏳ Note: Children fast till 12:00 PM
            </span>
          </div>

          <div className="schedule-block">
            <h4>📍 Our Address</h4>
            <p>
              Rehoboth Hall, 26, Baale Street off Adebowale Street, Ojodu
              Berger, Lagos.
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-solid"
              style={{ marginTop: "12px", fontSize: "0.9rem", padding: "9px 18px" }}
            >
              Get Directions on Google Maps 🗺️
            </a>
          </div>
        </div>

        <div className="map-container">
          <iframe
            title="CM Shining Star Google Map"
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "310px", display: "block" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
  