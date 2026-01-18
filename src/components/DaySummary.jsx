import "./DaySummary.css";
import { MOOD_CONFIG } from "../utils/moodConfig";
import EnergyBreakdown from "./EnergyBreakdown";
import { useLang } from "../i18n/useLang";
import { calcTotalScore } from "../utils/calcTotalScore";

export default function DaySummary({
  mood,
  sleep,
  habits,
  aboutDay
}) {
  const { t } = useLang();

  const normalizedMood =
    typeof mood === "string" ? mood.toLowerCase() : null;

  const moodConfig =
    normalizedMood && MOOD_CONFIG[normalizedMood]
      ? MOOD_CONFIG[normalizedMood]
      : null;

  const hasSleep =
    Number.isFinite(sleep) && sleep > 0;

  const hasText =
    typeof aboutDay === "string" &&
    aboutDay.trim().length > 0;

  const scores = calcTotalScore({
    mood: normalizedMood,
    sleep,
    habits
  });

  const {
    moodScore,
    sleepScore,
    habitsScore,
    total
  } = scores;

  const hasAnyData =
    normalizedMood != null ||
    hasSleep ||
    (Array.isArray(habits) && habits.some(h => h.done));

  const isDark =
    document.documentElement.querySelector(".site.dark") !== null;

  return (
    <div
      className={
        "summary-card" +
        (moodConfig ? " with-mood-bg" : "")
      }
      style={
        moodConfig
          ? {
              borderLeft: `6px solid ${moodConfig.color}`,
              background: isDark
                ? `linear-gradient(
                    180deg,
                    ${moodConfig.color}55,
                    rgba(0,0,0,0.35)
                  )`
                : `linear-gradient(
                    180deg,
                    ${moodConfig.color}55,
                    #f5f5f7
                  )`
            }
          : undefined
      }
    >
      <h3 className="summary-title mood-text-primary">
        {t("aboutDay")}
      </h3>

      <div className="summary-reflection">
        {hasText && (
          <p className="summary-about-text mood-text-secondary">
            {aboutDay}
          </p>
        )}
      </div>

      <div className="summary-facts">
        <p className="summary-text mood-text-muted">
          {t("energy")}:{" "}
          <strong>{hasAnyData ? total : "—"}</strong>
        </p>

        <p className="summary-text mood-text-muted">
          {t("mood")}:{" "}
          <strong>
            {normalizedMood
              ? t("moods." + normalizedMood)
              : "—"}
          </strong>
        </p>

        <p className="summary-text mood-text-muted">
          {t("sleep")}:{" "}
          <strong>{hasSleep ? sleep + "h" : "—"}</strong>
        </p>
      </div>

      {hasAnyData && (
        <EnergyBreakdown
          moodScore={moodScore}
          sleepScore={sleepScore}
          habitsScore={habitsScore}
          total={total}
        />
      )}
    </div>
  );
}
