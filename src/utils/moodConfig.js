export const MOOD_CONFIG = {
    awful: {
        color: "#e53935",
        icon: "🥲",
        getMessage(hasDone) {
            return hasDone ?
                "💙 You did well despite your mood" :
                "🤍 It’s okay to take it slow on hard days";
        }
    },

    bad: {
        color: "#fb8c00",
        icon: "😔",
        getMessage(hasDone) {
            return hasDone ?
                "💙 You did well despite your mood" :
                "🤍 It’s okay to take it slow on hard days";
        }
    },

    okay: {
        color: "#fbc02d",
        icon: "😐",
        getMessage(hasDone) {
            return hasDone ?
                "🙂 You showed up today" :
                "🌱 Neutral days are for resetting";
        }
    },

    good: {
        color: "#43a047",
        icon: "🙂",
        getMessage(hasDone) {
            return hasDone ?
                "✨ Nice progress today" :
                "☀️ Enjoy the day at your own pace";
        }
    },

    great: {
        color: "#667eea", // ✅ ВОЗВРАЩЁН НУЖНЫЙ ЦВЕТ
        icon: "😄", // ✅ ЧИСТАЯ И ПОНЯТНАЯ ИКОНА
        getMessage(hasDone) {
            return hasDone ?
                "🌟 Amazing energy today" :
                "⚡ Save your energy for what matters";
        }
    }
};

export const ENERGY_COLORS = {
    low: "#ff6b6b",
    mid: "#ffd166",
    good: "#6bcf63",
    high: "#4dabf7"
};