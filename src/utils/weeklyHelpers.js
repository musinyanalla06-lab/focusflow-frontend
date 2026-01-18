import { MOOD_CONFIG } from "./moodConfig";
import { getLocalDateKey } from "./dateKey";

/* ===== last 7 days ===== */
export function getLast7Days(days) {
    const today = new Date();
    const result = [];

    for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const key = getLocalDateKey(d);
        result.push([key, days[key] || {}]);
    }

    return result;
}

/* ===== value by mode ===== */
/* rating = balance vs norm (technical name stays rating) */
export function getDayValue(day, mode) {
    if (mode === "sleep") return day.sleep || 0;

    if (day.rating === "excellent") return 10;
    if (day.rating === "good") return 7;
    if (day.rating === "okay") return 4;
    return 0;
}

/* ===== best day ===== */
export function getBestDay(entries, mode) {
    let bestKey = null;
    let bestValue = 0;

    entries.forEach(([key, day]) => {
        const v = getDayValue(day, mode);
        if (v > bestValue) {
            bestValue = v;
            bestKey = key;
        }
    });

    return bestKey;
}

/* ===== mood color ===== */
export function getMoodColor(mood) {
    return mood && MOOD_CONFIG[mood] ?
        MOOD_CONFIG[mood].color :
        "#cfcfcf";
}