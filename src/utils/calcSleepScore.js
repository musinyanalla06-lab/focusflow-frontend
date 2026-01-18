export function calcSleepScore(sleep) {
    if (!Number.isFinite(sleep) || sleep <= 0) return 0;

    const score = (sleep / 8) * 100;
    return Math.round(
        Math.min(Math.max(score, 0), 100)
    );
}