import { useMemo, useState } from "react";
import "./Trackers.css";

export default function WeeklyChart({ days = {} }) {
  const [mode, setMode] = useState("sleep");

  const data = useMemo(() => {
    const today = new Date();
    return [...Array(7)].map((_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (6 - i));
      const key = d.toISOString().slice(0, 10);
      const day = days[key] || {};

      return {
        label: d.toLocaleDateString("en-US", {
          weekday: "short"
        }),
        sleep: day.sleep ?? null,
        rating: day.rating ?? null
      };
    });
  }, [days]);

  return (
    <>
      <div className="chart-switch">
        <button
          className={mode === "sleep" ? "active" : ""}
          onClick={() => setMode("sleep")}
        >
          Sleep
        </button>

        <button
          className={mode === "rating" ? "active" : ""}
          onClick={() => setMode("rating")}
        >
          Rating
        </button>
      </div>

      <div className="chart-scale">
        {mode === "sleep"
          ? "Sleep (hours)"
          : "Day rating"}
      </div>

      {/* ✅ ADDED */}
      {mode === "rating" && (
        <div className="chart-hint">
          Daily balance (compared to norm)
        </div>
      )}

      <div className="chart">
        {data.map((d) => {
          const value =
            mode === "sleep"
              ? d.sleep
              : ratingToNumber(d.rating);

          const percent =
            value == null ? 0 : (value / 10) * 100;

          const level =
            percent >= 70
              ? "high"
              : percent >= 40
              ? "mid"
              : "low";

          return (
            <div key={d.label} className="chart-column">
              <div className="bar-value">
                {value ?? "–"}
              </div>

              <div
                className={`bar ${level}`}
                style={{ height: `${percent}%` }}
              />

              <div className="label">{d.label}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function ratingToNumber(rating) {
  switch (rating) {
    case "excellent":
      return 10;
    case "good":
      return 7;
    case "okay":
      return 5;
    default:
      return null;
  }
}
