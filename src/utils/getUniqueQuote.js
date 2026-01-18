import { QUOTES_POOL } from "../data/quotesPool";

export function getUniqueQuote(usedIds = []) {
    const available = QUOTES_POOL.filter(
        (q) => !usedIds.includes(q.id)
    );

    if (available.length === 0) {
        localStorage.removeItem("usedQuotes");
    }

    return available[
        Math.floor(Math.random() * available.length)
    ];
}