// src/utils/shouldUpdateQuote.js

export function shouldUpdateQuote(prevDay, nextDay) {
    // если раньше цитаты не было — можно обновлять
    if (!prevDay || !prevDay.quoteId) return true;

    // если изменился rating
    if (prevDay.rating !== nextDay.rating) return true;

    // если изменилась energy zone
    if (prevDay.energyZone !== nextDay.energyZone) return true;

    return false;
}