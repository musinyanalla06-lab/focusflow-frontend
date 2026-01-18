export function calculateEnergy({ mood, sleep, habits }) {
    let moodScore = 0;
    let sleepScore = 0;
    let habitsScore = 0;

    // Mood contribution
    if (mood === "happy") moodScore = 30;
    if (mood === "neutral") moodScore = 20;
    if (mood === "sad") moodScore = 10;

    // Sleep contribution
    if (sleep >= 8) sleepScore = 25;
    else if (sleep >= 6) sleepScore = 15;
    else if (sleep > 0) sleepScore = 5;

    // Habits contribution
    const doneCount = habits ?
        Object.values(habits).filter(Boolean).length :
        0;

    habitsScore = doneCount * 10; // например

    const total = moodScore + sleepScore + habitsScore;

    return {
        total,
        moodScore,
        sleepScore,
        habitsScore
    };
}