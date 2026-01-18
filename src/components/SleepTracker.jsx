import { useMemo } from "react";
import { useLang } from "../i18n/useLang";
import { getSleepRating } from "../utils/getSleepRating";
import "../styles/sleep.css";

export default function SleepTracker({ value, onChange }) {
  const { t } = useLang();

  const numericValue =
    value === "" || value === undefined || value === null
      ? ""
      : Math.min(15, Math.max(0, Number(value)));

  /* ===== рейтинг сна (1–5) ===== */
  const rating =
    numericValue === "" ? null : getSleepRating(numericValue);

  /* ===== вчерашний сон ===== */
  const yesterdayKey = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().slice(0, 10);
  }, []);

  const yesterdaySleep = useMemo(() => {
    const days = JSON.parse(localStorage.getItem("days")) || {};
    return days[yesterdayKey]?.sleep;
  }, [yesterdayKey]);

  /* ===== сравнение ===== */
  const comparison = useMemo(() => {
    if (
      numericValue === "" ||
      yesterdaySleep === undefined ||
      yesterdaySleep === null
    )
      return null;

    const diff = +(numericValue - yesterdaySleep).toFixed(1);
    if (diff > 0)
      return t("sleepCompare.better", { value: diff });
    if (diff < 0)
      return t("sleepCompare.worse", {
        value: Math.abs(diff)
      });
    return t("sleepCompare.same");
  }, [numericValue, yesterdaySleep, t]);

  /* ===== прогресс ===== */
  const progress =
    numericValue === "" ? 0 : Math.min((numericValue / 9) * 100, 100);

  /* ===== подсказка ===== */
  const tip = useMemo(() => {
    if (numericValue === "") return null;
    if (numericValue < 6) return t("sleepTip.early");
    if (numericValue < 7) return t("sleepTip.aim");
    return t("sleepTip.great"); // 7 часов и больше
  }, [numericValue, t]);

  const ratingText = rating
    ? t(`sleepRatings.${rating}`)
    : null;

  return (
    <div
      className={`tracker-card sleep-tracker ${
         rating <= 2 ? "low" : rating === 3 ? "mid" : rating ? "high" : ""
      }`}
    >
      <h3>{t("sleep")}</h3>

      <label>
        😴 {t("hoursSlept")}
        <input
          type="number"
          min="0"
          max="15"
          step="0.5"
          value={numericValue}
          onChange={(e) =>
            onChange(
              e.target.value === "" ? "" : Number(e.target.value)
            )
          }
        />
      </label>

      <p className="sleep-value">
        {numericValue === "" ? "—" : numericValue} {t("hours")}
      </p>

      {ratingText && (
        <p
        className={`sleep-status ${
          rating <= 2 ? "low" : rating === 3 ? "mid" : "high"
        }`}
      >
        {ratingText}
      </p>
      
      )}

      {comparison && (
        <p className="sleep-compare">{comparison}</p>
      )}

      <div className="sleep-bar">
        <div
          className={`sleep-bar-fill sleep-${rating || ""}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="sleep-hint">
        {t("sleepRecommended")}{" "}
        <strong>7–9 {t("hours")}</strong>
      </p>

      {tip && <p className="sleep-tip">{tip}</p>}
    </div>
  );
}
