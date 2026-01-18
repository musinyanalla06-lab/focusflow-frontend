import "./MoodTracker.css";
import { useLang } from "../i18n/useLang";
import { MOOD_CONFIG } from "../utils/moodConfig";

const MOOD_ORDER = ["great", "good", "okay", "bad", "awful"];

export default function MoodTracker({ mood, onChange }) {
  const { t } = useLang();

  const activeColor =
    mood && MOOD_CONFIG[mood]
      ? MOOD_CONFIG[mood].color
      : "#cbd5e0";

  return (
    <div
      className="mood-card"
      style={{
        borderTop: `4px solid ${activeColor}`,
        transition: "border-color 0.25s ease"
      }}
    >
      <h3 className="mood-title">
        {t("howDoYouFeel")}
      </h3>

      <div className="mood-options">
        {MOOD_ORDER.map((key) => {
          const moodData = MOOD_CONFIG[key];
          const isActive = mood === key;

          return (
            <button
              key={key}
              className={`mood-btn ${isActive ? "active" : ""}`}
              style={{
                backgroundColor: isActive
                  ? moodData.color
                  : "#f5f5f7",
                opacity: !isActive && mood ? 0.6 : 1,
                transition: "all 0.2s ease"
              }}
              onClick={() =>
                onChange(mood === key ? null : key)
              }
            >
              <span className="emoji">
                {moodData.icon}
              </span>

              <span className="label">
                {t(`moods.${key}`)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
