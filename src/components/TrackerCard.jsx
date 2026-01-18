import "./TrackerCard.css";

export default function TrackerCard({ title }) {
  return (
    <div className="tracker-card">
      <h3 className="tracker-title">{title}</h3>

      <div className="bars-container">
        <div className="average-line"></div>

        <div className="bar-wrapper">
          <span className="bar-value">7</span>
          <div className="bar" style={{ "--value": "70%" }}></div>
        </div>

        <div className="bar-wrapper">
          <span className="bar-value">4</span>
          <div className="bar" style={{ "--value": "40%" }}></div>
        </div>

        <div className="bar-wrapper">
          <span className="bar-value">9</span>
          <div className="bar" style={{ "--value": "90%" }}></div>
        </div>
      </div>
    </div>
  );
}
