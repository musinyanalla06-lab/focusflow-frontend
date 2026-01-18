import { useEffect, useState } from "react";
import "./QuoteBox.css";

const ZONE_COLORS = {
  low: "#ff6b6b",
  mid: "#ffd166",
  good: "#6bcf63",
  high: "#4dabf7"
};

export default function QuoteBox({ quote, energyZone }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!quote) return;

    const t = setTimeout(() => setVisible(true), 60);
    return () => {
      clearTimeout(t);
      setVisible(false);
    };
  }, [quote]);

  return (
    <div
      className="tracker-card quote-card"
      style={
        energyZone
          ? { borderLeft: `4px solid ${ZONE_COLORS[energyZone]}` }
          : undefined
      }
    >
      <h3>Daily Quote</h3>

      {quote ? (
        <div className={`quote-box ${visible ? "show" : ""}`}>
          <p className="quote-text">“{quote.text}”</p>
          {quote.author && (
            <span className="quote-author">— {quote.author}</span>
          )}
        </div>
      ) : (
        <div className="quote-placeholder">
          Your quote will appear as your day takes shape ✨
        </div>
      )}
    </div>
  );
}
