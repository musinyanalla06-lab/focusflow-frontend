const MOOD_POINTS = {
    great: 100,
    good: 75,
    okay: 50,
    bad: 25,
    awful: 0
};

export function calcTotalScore({ mood, sleep, habits }) {
    const values = [];

    let moodScore = null;
    let sleepScore = null;
    let habitsScore = null;

    /* ===== Mood ===== */
    if (mood && MOOD_POINTS[mood] !== undefined) {
        moodScore = MOOD_POINTS[mood];
        values.push(moodScore);
    }

    /* ===== Sleep ===== */
    if (Number.isFinite(sleep) && sleep > 0) {
        if (sleep >= 8) sleepScore = 100;
        else if (sleep >= 7) sleepScore = 85;
        else if (sleep >= 6) sleepScore = 70;
        else if (sleep >= 5) sleepScore = 50;
        else sleepScore = 25;

        values.push(sleepScore);
    }

    /* ===== Habits ===== */
    if (Array.isArray(habits) && habits.length > 0) {
        const done = habits.filter(h => h.done).length;
        habitsScore = Math.round(
            (done / habits.length) * 100
        );
        values.push(habitsScore);
    }

    const total =
        values.length > 0 ?
        Math.round(
            values.reduce((a, b) => a + b, 0) /
            values.length
        ) :
        0;

    return {
        moodScore,
        sleepScore,
        habitsScore,
        total
    };
}