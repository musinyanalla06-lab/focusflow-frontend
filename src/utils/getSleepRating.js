export function getSleepRating(hours) {
    if (hours < 4) return 1;
    if (hours < 5.5) return 2;
    if (hours < 7) return 3;
    if (hours < 8.5) return 4;
    return 5;
}