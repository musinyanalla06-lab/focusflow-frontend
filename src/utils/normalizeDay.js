const BASE_HABITS = [
    { id: "water", label: "Drink water", done: false, base: true },
    { id: "workout", label: "Workout", done: false, base: true },
    { id: "reading", label: "Reading", done: false, base: true },
    { id: "outside", label: "Go outside", done: false, base: true },
    { id: "sleep_routine", label: "Sleep on time", done: false, base: true }
];


export function normalizeDay(day = {}) {
    const existingHabits = Array.isArray(day.habits) ?
        day.habits : [];

    const mergedHabits = [
        ...BASE_HABITS.map(base => {
            const found = existingHabits.find(
                h => h.id === base.id
            );
            return found ? {...base, done: found.done } :
                base;
        }),
        ...existingHabits.filter(h => !h.base)
    ];

    return {
        mood: day.mood || null,
        sleep: Number.isFinite(day.sleep) ? day.sleep : null,
        rating: day.rating || "empty",
        habits: mergedHabits,
        note: typeof day.note === "string" ? day.note : ""
    };
}