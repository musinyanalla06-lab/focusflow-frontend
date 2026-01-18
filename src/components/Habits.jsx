import { useState, useMemo } from "react";
import "../styles/habits.css";
import { useLang } from "../i18n/useLang";

export default function Habits({ value = [], onChange }) {
  const { t } = useLang();
  const [text, setText] = useState("");
  /* ===== AUTO EMOJI DETECTOR (RU / EN / HY) ===== */
  function detectEmoji(label) {
    const text = label.toLowerCase();

    // water
    if (text.includes("вода") || text.includes("water") || text.includes("ջուր")) return "💧";

    // sport
    if (
      text.includes("спорт") || text.includes("трен") || text.includes("бег") ||
      text.includes("workout") || text.includes("run") ||
      text.includes("սպորտ") || text.includes("մարզ")
    ) return "🏃‍♀️";

    // reading
    if (
      text.includes("читать") || text.includes("книга") || text.includes("read") ||
      text.includes("կարդ") || text.includes("գիրք")
    ) return "📖";

    // movies
    if (
      text.includes("фильм") || text.includes("кино") || text.includes("movie") ||
      text.includes("film") || text.includes("ֆիլմ") || text.includes("կինո")
    ) return "🎬";

    // music
    if (
      text.includes("музык") || text.includes("песня") || text.includes("music") ||
      text.includes("երաժշտ") || text.includes("երգ")
    ) return "🎵";

    // meditation / yoga
    if (
      text.includes("медитац") || text.includes("йог") || text.includes("meditat") ||
      text.includes("յոգ") || text.includes("մեդիտ")
    ) return "🧘‍♀️";

    // walk / outside
    if (
      text.includes("прогул") || text.includes("улиц") || text.includes("walk") ||
      text.includes("քայլ") || text.includes("զբոս")
    ) return "🌿";

    // sleep
    if (
      text.includes("сон") || text.includes("sleep") || text.includes("քուն")
    ) return "😴";

    // drawing / creativity
    if (
      text.includes("рис") || text.includes("draw") || text.includes("art") ||
      text.includes("նկար") || text.includes("ստեղծ")
    ) return "🎨";

    // dancing
    if (
      text.includes("танц") || text.includes("dance") || text.includes("պար")
    ) return "💃";

    // study
    if (
      text.includes("учеб") || text.includes("учиться") || text.includes("study") ||
      text.includes("курс") || text.includes("ուսում") || text.includes("սովոր")
    ) return "🎓";

    // programming
    if (
      text.includes("код") || text.includes("программ") || text.includes("code") ||
      text.includes("dev") || text.includes("ծրագր")
    ) return "💻";

    // planning
    if (
      text.includes("план") || text.includes("цель") || text.includes("todo") ||
      text.includes("նպատակ") || text.includes("պլան")
    ) return "📝";

    // communication
    if (
      text.includes("друз") || text.includes("общен") || text.includes("chat") ||
      text.includes("ընկեր") || text.includes("զրույց")
    ) return "💬";

    // home / cleaning
    if (
      text.includes("уборк") || text.includes("дом") || text.includes("clean") ||
      text.includes("տուն") || text.includes("մաքր")
    ) return "🏠";

    return "🌱";
  }

  /* ===== TOGGLE ===== */
  function toggleHabit(id) {
    onChange(
      value.map(h =>
        h.id === id ? { ...h, done: !h.done } : h
      )
    );
  }

  /* ===== ADD CUSTOM HABIT (ENTER SUPPORT) ===== */
  function addHabit() {
    if (!text.trim()) return;

    const newHabit = {
      id: Date.now().toString(),
      label: text.trim(),
      done: false,
      base: false,
      emoji: detectEmoji(text.trim())
    };

    onChange([...value, newHabit]);
    setText("");
  }

  /* ===== DELETE (ONLY CUSTOM) ===== */
  function deleteHabit(id) {
    onChange(value.filter(h => h.id !== id));
  }

  /* ===== ICON ===== */
  function getIcon(habit) {
    if (!habit.base) return habit.emoji || "🌱";
    if (habit.id === "water") return "💧";
    if (habit.id === "workout") return "🏃‍♀️";
    if (habit.id === "reading") return "📖";
    if (habit.id === "outside") return "🌿";
    if (habit.id === "sleep") return "😴";
    return "🌱";
  }

  /* ===== LABEL ===== */
  function getLabel(habit) {
    if (habit.base) {
      const key =
        habit.id === "sleep_routine"
          ? "sleep"
          : habit.id;
      return t("habitsBase." + key);
    }
    return habit.label;
  }

  /* ===== STATUS LOGIC (2 + 3) ===== */
  const doneCount = value.filter(h => h.done).length;
  const total = value.length;

  const emotionalStatus = useMemo(() => {
    if (total === 0) {
      return { level: "empty", text: t("habitsEmotional.rest") };
    }
    if (doneCount === 0) {
      return { level: "missing", text: t("habitsEmotional.start") };
    }

    const percent = doneCount / total;

    if (percent === 1) {
      return { level: "done", text: t("habitsEmotional.great") };
    }
    if (percent >= 0.5) {
      return { level: "almost", text: t("habitsEmotional.goodProgress") };
    }
    return { level: "almost", text: t("habitsEmotional.process") };
  }, [doneCount, total, t]);

  return (
    <div className={`tracker-card habits-tracker ${emotionalStatus.level}`}>
      <h3>{t("habits")}</h3>

      <div className="habits-grid">
        {value.map(habit => (
          <div
            key={habit.id}
            className={
              "habit-card" +
              (habit.done ? " done" : "") +
              (habit.base ? " base" : "")
            }
            onClick={() => toggleHabit(habit.id)}
          >
            <div className="habit-card-top">
              <span className="habit-icon">
                {getIcon(habit)}
              </span>

              {!habit.base && (
                <button
                  className="habit-remove"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteHabit(habit.id);
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            <span className="habit-label">
              {getLabel(habit)}
            </span>

            {habit.done && (
              <div className="habit-check">✓</div>
            )}
          </div>
        ))}
      </div>

      <p className={`habits-status ${emotionalStatus.level}`}>
        {emotionalStatus.text}
      </p>

      <div className="habit-add">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addHabit();
            }
          }}
          placeholder={t("addHabit")}
        />
        <button onClick={addHabit}>
          {t("add")}
        </button>
      </div>
    </div>
  );
}
