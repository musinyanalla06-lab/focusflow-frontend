import { MOOD_CONFIG } from "./moodConfig";

const MOOD_WEIGHT = {
    awful: 1,
    bad: 2,
    okay: 3,
    good: 4,
    great: 5
};

export function getWeekMood(days) {
    const moods = Object.values(days || {})
        .map((d) => d.mood)
        .filter(Boolean);

    if (moods.length === 0) return null;

    const avg =
        moods.reduce((sum, m) => sum + MOOD_WEIGHT[m], 0) /
        moods.length;

    const rounded = Math.round(avg);

    return Object.keys(MOOD_WEIGHT).find(
        (key) => MOOD_WEIGHT[key] === rounded
    );
}