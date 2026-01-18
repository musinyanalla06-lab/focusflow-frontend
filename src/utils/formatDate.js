import { getWeekdayKey } from "./getWeekdayKey";
import { getMonthKey } from "./getMonthKey";

export function formatDate(date, t, options = {}) {
    const d = new Date(date);

    const weekdayKey = getWeekdayKey(d);
    const monthKey = getMonthKey(d);
    const day = d.getDate();

    if (options.short) {
        return `${t(`weekdaysShort.${weekdayKey}`)}, ${day} ${t(
      `months.${monthKey}`
    )}`;
  }

  return `${t(`weekdays.${weekdayKey}`)}, ${day} ${t(
    `months.${monthKey}`
  )}`;
}