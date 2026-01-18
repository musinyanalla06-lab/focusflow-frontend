export function isDayFinal(day) {
    if (!day) return false;
    if (!day.rating || day.rating === "empty") return false;
    return true;
}