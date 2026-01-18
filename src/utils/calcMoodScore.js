export function calcMoodScore(mood) {
    const MOOD_SCORES = {
        awful: 0,
        bad: 10,
        okay: 25,
        good: 40,
        great: 50
    };

    if (MOOD_SCORES[mood] !== undefined) {
        return MOOD_SCORES[mood];
    }

    return 0;
}