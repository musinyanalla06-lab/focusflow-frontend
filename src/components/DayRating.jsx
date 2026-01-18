import "./Trackers.css";

const RATING_CONFIG = {
  excellent: {
    icon: "✨",
    title: "Excellent day",
    subtitle: "Everything aligned today"
  },
  good: {
    icon: "🙂",
    title: "Good day",
    subtitle: "Nice balance"
  },
  okay: {
    icon: "🌱",
    title: "You showed up",
    subtitle: "Even small steps count"
  },
  empty: {
    icon: "💤",
    title: "Rest day",
    subtitle: "Rest is part of growth"
  }
};

export default function DayRating({
  value = "empty",
  coreDone = 0,
  coreTotal = 0,
  extraDone = 0,
  mood
}) {
  const rating = RATING_CONFIG[value] || RATING_CONFIG.empty;

  const showedUp = coreDone > 0;
  const moodSupport =
    (mood === "sad" || mood === "bad") && showedUp;

  return (
    <div className={`tracker-card day-rating-card ${value}`}>
      <h3>Day Rating</h3>

      {/* main */}
      <div className="day-rating-main">
        <span className="day-rating-icon">
          {rating.icon}
        </span>

        <div className="day-rating-text">
          <div className="day-rating-title">
            {rating.title}
          </div>
          <div className="day-rating-subtitle">
            {rating.subtitle}
          </div>
        </div>
      </div>

      {/* reason */}
      <div className="day-rating-reason">
        Core habits: {coreDone} / {coreTotal}
        {extraDone > 0 && (
          <span> • Extras: {extraDone} ✨</span>
        )}
      </div>

      {/* badge */}
      {showedUp && (
        <div className="day-rating-badge">
          🏷 You showed up today
        </div>
      )}

      {/* mood support */}
      {moodSupport && (
        <div className="day-rating-mood">
          💙 You did well despite your mood
        </div>
      )}
    </div>
  );
}
