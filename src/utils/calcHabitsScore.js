export function calcHabitsScore(habits) {
    if (!habits || typeof habits !== "object") return 0;

    const values = Object.values(habits);
    if (values.length === 0) return 0;

    const completed = values.filter(v => v === true).length;
    const score = (completed / values.length) * 100;

    return Math.round(score);
}