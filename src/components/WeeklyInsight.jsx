import { useLang } from "../i18n/useLang";

export default function WeeklyInsight({ weekMood }) {
  const { t } = useLang();

  if (!weekMood) {
    return (
      <div className="weekly-insight">
        {t("weeklyInsight.empty")}
      </div>
    );
  }

  if (weekMood === "great" || weekMood === "good") {
    return (
      <div className="weekly-insight">
        {t("weeklyInsight.positive")}
      </div>
    );
  }

  if (weekMood === "bad" || weekMood === "awful") {
    return (
      <div className="weekly-insight">
        {t("weeklyInsight.gentle")}
      </div>
    );
  }

  return (
    <div className="weekly-insight">
      {t("weeklyInsight.neutral")}
    </div>
  );
}
