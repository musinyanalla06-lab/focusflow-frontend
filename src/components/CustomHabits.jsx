import { useState } from "react";
import { useLang } from "../i18n/useLang";

export default function CustomHabits({ habits, onChange }) {
  const { t } = useLang();
  const [newHabit, setNewHabit] = useState("");

  function addHabit() {
    if (!newHabit.trim()) return;

    onChange([
      ...habits,
      {
        id: Date.now().toString(),
        label: newHabit.trim(),
        done: false
      }
    ]);

    setNewHabit("");
  }

  function toggleHabit(id) {
    onChange(
      habits.map(h =>
        h.id === id ? { ...h, done: !h.done } : h
      )
    );
  }

  function deleteHabit(id) {
    onChange(habits.filter(h => h.id !== id));
  }

  return (
    <div className="tracker-card">
      <h3>{t("habits")}</h3>

      {habits.map(habit => (
        <div key={habit.id} className="habit-row">
          <label className="habit-item">
            <input
              type="checkbox"
              checked={habit.done}
              onChange={() => toggleHabit(habit.id)}
            />
            <span>{habit.label}</span>
          </label>

          <button
            className="habit-delete"
            onClick={() => deleteHabit(habit.id)}
          >
            ✕
          </button>
        </div>
      ))}

      <div className="habit-add">
        <input
          value={newHabit}
          onChange={e => setNewHabit(e.target.value)}
          placeholder={t("addHabit")}
        />
        <button onClick={addHabit}>
          {t("add")}
        </button>
      </div>
    </div>
  );
}
