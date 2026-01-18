const KEY = "usedQuotes";

export function getUsedQuotes() {
    return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function markQuoteUsed(id) {
    const used = getUsedQuotes();
    if (!used.includes(id)) {
        localStorage.setItem(KEY, JSON.stringify([...used, id]));
    }
}