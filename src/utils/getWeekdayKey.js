export function getWeekdayKey(date) {
    const map = [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday"
    ];

    return map[new Date(date).getDay()];
}