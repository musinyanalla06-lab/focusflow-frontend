export function getMonthKey(date) {
    const map = [
        "january",
        "february",
        "march",
        "april",
        "may",
        "june",
        "july",
        "august",
        "september",
        "october",
        "november",
        "december"
    ];

    return map[new Date(date).getMonth()];
}