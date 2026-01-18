import { getWeekdayKey } from "../utils/getWeekdayKey";
import { getMonthKey } from "../utils/getMonthKey";
import {
  getDayValue,
  getMoodColor
} from "../utils/weeklyHelpers";
import { useLang } from "../i18n/useLang";

export default function WeeklyBar({
  dateKey,
  day,
  index,
  mode,
  isBest
}) {
  const { t } = useLang();

  const value = getDayValue(day, mode);
  const max = 10;
  const chartHeight = 140;
  const minHeight = 8;

  const height =
    value > 0
      ? Math.max((value / max) * chartHeight, minHeight)
      : 0;

  const date = new Date(dateKey);
  const weekdayKey = getWeekdayKey(date);
  const monthKey = getMonthKey(date);
  const dayNum = date.getDate();

  const moodColor = getMoodColor(day.mood);

  const tooltip =
    `${t("mood")}: ${
      day.mood ? t("moods." + day.mood) : "—"
    }\n` +
    `${t("sleep")}: ${day.sleep || 0} ${t("hours")}\n` +
    `${t("balance")}: ${day.rating || "—"}`;

  return (
    <div
      className={
        "sleep-bar-wrapper" +
        (isBest ? " best" : "")
      }
      title={tooltip}
    >
      <div className="sleep-value">
        {value > 0 ? Math.round(value) : ""}
      </div>

      <div className="sleep-bar-area">
        <div className="sleep-bar-bg">
          <div
            className="sleep-bar animated"
            style={{
              height: height + "px",
              background: `linear-gradient(
                180deg,
                ${moodColor}cc,
                ${moodColor}
              )`,
              animationDelay: index * 80 + "ms"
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
}
