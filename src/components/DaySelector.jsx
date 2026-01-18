import "./DaySelector.css";
import { useLang } from "../i18n/useLang";
import { getWeekdayKey } from "../utils/getWeekdayKey";

export default function DaySelector({ selectedDate, onSelect }) {
  const { t } = useLang();
  const days = getLastDays(7);

  return (
    <div className="day-selector">
      {days.map((day) => {
        const isActive = day.key === selectedDate;

        return (
          <button
            key={day.key}
            className={`day-btn ${isActive ? "active" : ""}`}
            onClick={() => onSelect(day.key)}
          >
            <span className="day-week">
              {t(`weekdaysShort.${day.weekdayKey}`)}
            </span>
            <span className="day-num">{day.day}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ===== helpers ===== */
function getLastDays(count) {
  const result = [];
  const today = new Date();

  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - i
    );

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    result.push({
      key: `${year}-${month}-${day}`,
      day: d.getDate(),
      weekdayKey: getWeekdayKey(d),
    });
  }

  return result;
}
