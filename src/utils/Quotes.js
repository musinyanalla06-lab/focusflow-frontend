const quotesByMood = {
    great: [
        "This is your day. Own it.",
        "Happiness looks good on you."
    ],
    good: [
        "Keep going, you’re doing well.",
        "Small joys matter."
    ],
    okay: [
        "Balance is still progress.",
        "It’s fine to be just okay."
    ],
    bad: [
        "Be gentle with yourself today.",
        "Storms pass."
    ],
    awful: [
        "You survived today — that’s enough.",
        "Tomorrow can be softer."
    ],
    default: [
        "Every day is a new beginning.",
        "You’re allowed to take things slow."
    ]
};

export function getUniqueQuote(mood, usedQuotes = []) {
    const list = quotesByMood[mood] || quotesByMood.default;
    const available = list.filter(q => !usedQuotes.includes(q));

    if (available.length === 0) return list[0];
    return available[Math.floor(Math.random() * available.length)];
}