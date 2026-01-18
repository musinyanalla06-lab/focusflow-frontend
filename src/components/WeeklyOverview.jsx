import { useState } from "react";
import { MOOD_CONFIG } from "../utils/moodConfig";
import { getWeekMood } from "../utils/getWeekMood";
import { getWeekdayKey } from "../utils/getWeekdayKey";
import { getMonthKey } from "../utils/getMonthKey";
import { getLocalDateKey } from "../utils/dateKey";
import { useLang } from "../i18n/useLang";

/* ===== SAFE LOCAL DATE PARSER ===== */
function parseLocalDate(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export default function WeeklyOverview({ days }) {
  const { t } = useLang();
  const [mode, setMode] = useState("sleep");

  /* ===== CONFIG ===== */
  const maxSleep = 10;
  const sleepNorm = 8;
  const maxRating = 10;
  const ratingNorm = 7;

  const chartHeight = 140;
  const minBarHeight = 8;

  /* ===== LAST 7 DAYS (STABLE ORDER) ===== */
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  const entries = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = getLocalDateKey(d);
    entries.push([key, days[key] || {}]);
  }

  /* ===== WEEK MOOD ===== */
  const weekObject = {};
  entries.forEach(([key, day]) => (weekObject[key] = day));

  const weekMood = getWeekMood(weekObject);
  const moodConfig =
    weekMood && MOOD_CONFIG[weekMood]
      ? MOOD_CONFIG[weekMood]
      : null;

  /* ===== HELPERS ===== */
  function ratingToValue(rating) {
    if (rating === "excellent") return 10;
    if (rating === "good") return 7;
    if (rating === "okay") return 4;
    return 0;
  }

  function getValue(day) {
    return mode === "sleep"
      ? day.sleep || 0
      : ratingToValue(day.rating);
  }

  function getMoodColor(mood) {
    return mood && MOOD_CONFIG[mood]
      ? MOOD_CONFIG[mood].color
      : "#bbb";
  }

  /* ===== BEST DAY ===== */
  let bestKey = null;
  let bestValue = 0;

  entries.forEach(([key, day]) => {
    const v = getValue(day);
    if (v > bestValue) {
      bestValue = v;
      bestKey = key;
    }
  });

  return (
    <div
      className="tracker-card"
      style={
        moodConfig
          ? { borderTop: "4px solid " + moodConfig.color }
          : undefined
      }
    >
      {/* ===== TABS ===== */}
      <div className="weekly-tabs">
        <button
          className={mode === "sleep" ? "active" : ""}
          onClick={() => setMode("sleep")}
        >
          {t("sleep")}
        </button>

        <button
          className={mode === "rating" ? "active" : ""}
          onClick={() => setMode("rating")}
        >
          {t("balance")}
        </button>
      </div>

      {/* ===== CHART ===== */}
      <div className="sleep-chart">
        <div
          className="sleep-norm-line"
          style={{
            bottom:
              mode === "sleep"
                ? (sleepNorm / maxSleep) * chartHeight + "px"
                : (ratingNorm / maxRating) * chartHeight + "px"
          }}
        />

        {entries.map(([dateKey, day], index) => {
          const value = getValue(day);
          const scale =
            mode === "sleep" ? maxSleep : maxRating;

          const heightPx =
            value > 0
              ? Math.max(
                  (value / scale) * chartHeight,
                  minBarHeight
                )
              : 0;

          const date = parseLocalDate(dateKey);
          const weekdayKey = getWeekdayKey(date);
          const monthKey = getMonthKey(date);
          const dayNum = date.getDate();

          const isToday = dateKey === todayKey;
          const isWeekend =
            weekdayKey === "saturday" ||
            weekdayKey === "sunday";
          const isBest = dateKey === bestKey;

          const moodColor = getMoodColor(day.mood);

          return (
            <div
              key={dateKey}
              className={
                "sleep-bar-wrapper" +
                (isToday ? " today" : "") +
                (isWeekend ? " weekend" : "") +
                (isBest ? " best" : "")
              }
            >
              <div className="sleep-value">
                {mode === "sleep" && value > 0
                  ? Math.round(value)
                  : " "}
              </div>

              <div className="sleep-bar-area">
                <div className="sleep-bar-bg">
                  <div
                    className="sleep-bar animated"
                    style={{
                      height: heightPx + "px",
                      background:
                        "linear-gradient(180deg, " +
                        moodColor +
                        "cc, " +
                        moodColor +
                        ")",
                      animationDelay:
                        index * 80 + "ms"
                    }}
                  />
                </div>
              </div>

              <div className="sleep-label">
                <div className="weekday">
                  {t("weekdaysShort." + weekdayKey)}
                </div>
                <div className="date">
                  {t("monthsShort." + monthKey)} {dayNum}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
