import "../styles/energy.css";
import { useLang } from "../i18n/useLang";

export default function EnergyBreakdown({
  moodScore,
  sleepScore,
  habitsScore,
  total
}) {
  const { t } = useLang();

  return (
    <div className="energy-breakdown">
      <h4 className="energy-title">
        {t("energyToday")}
      </h4>

      <div className="energy-list">
        {moodScore != null && (
          <div className="energy-row">
            <span>{t("mood")}</span>
            <strong>{moodScore}</strong>
          </div>
        )}

        {sleepScore != null && (
          <div className="energy-row">
            <span>{t("sleep")}</span>
            <strong>{sleepScore}</strong>
          </div>
        )}

        {habitsScore != null && (
          <div className="energy-row">
            <span>{t("habits")}</span>
            <strong>{habitsScore}</strong>
          </div>
        )}
      </div>

      <div className="energy-total">
        <span>{t("total")}</span>
        <strong>{total}</strong>
      </div>
    </div>
  );
}
