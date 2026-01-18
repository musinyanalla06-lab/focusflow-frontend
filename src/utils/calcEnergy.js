export function calcEnergy({ mood, sleep, habits }) {
    let moodScore = 50;

    if (mood === "great") moodScore = 90;
    if (mood === "good") moodScore = 70;
    if (mood === "ok") moodScore = 50;
    if (mood === "bad") moodScore = 30;
    if (mood === "awful") moodScore = 15;

    let sleepScore = 0;
    if (typeof sleep === "number") {
        sleepScore = Math.min((sleep / 8) * 100, 100);
    }

    const totalHabits = Object.keys(habits || {}).length;
    const doneHabits = Object.values(habits || {}).filter(Boolean).length;
    const habitsScore =
        totalHabits > 0 ? (doneHabits / totalHabits) * 100 : 0;

    // ✅ ВОТ ЭТА СТРОКА БЫЛА ПРОПУЩЕНА
    const total = Math.round(
        (moodScore + sleepScore + habitsScore) / 3
    );

    return {
        total,
        moodScore,
        sleepScore,
        habitsScore
    };
}