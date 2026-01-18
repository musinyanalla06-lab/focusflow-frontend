import { useState, useEffect } from "react";
import { useAuth } from "../context/useAuth";

import Header from "../components/Header";
import Footer from "../components/Footer";
import MoodTracker from "../components/MoodTracker";
import SleepTracker from "../components/SleepTracker";
import Habits from "../components/Habits";
import AboutTheDay from "../components/AboutTheDay";
import DaySummary from "../components/DaySummary";
import DaySelector from "../components/DaySelector";
import WeeklyOverview from "../components/WeeklyOverview";
import WeeklyReflection from "../components/WeeklyReflection";

import { normalizeDay } from "../utils/normalizeDay";
import { getLocalDateKey } from "../utils/dateKey";
import { MOOD_CONFIG } from "../utils/moodConfig";

import {
  getUserDataApi,
  saveUserDataApi,
} from "../api/auth";

import "./Dashboard.css";
import "../styles/cards.css";

export default function Dashboard() {
  const { user, token } = useAuth();

  const todayKey = getLocalDateKey();
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [days, setDays] = useState({});
  const [dirty, setDirty] = useState(false);

  /* ===== LOAD DATA FROM BACKEND ===== */
  useEffect(() => {
    if (!user || !token) return;

    async function loadData() {
      try {
        const data = await getUserDataApi(token);
        setDays(data.days || {});
        setDirty(false);
      } catch (err) {
        console.error("Failed to load user data", err);
      }
    }

    loadData();
  }, [user, token]);

  if (!user) return null;

  /* ===== LOCAL UPDATE ONLY ===== */
  function updateDay(field, value) {
    const baseDay = normalizeDay(days[selectedDate]);

    const updatedDay = {
      ...baseDay,
      [field]: value,
    };

    if (field === "habits" && Array.isArray(value)) {
      const total = value.length;
      const done = value.filter(h => h.done).length;

      let rating = "empty";
      if (total > 0) {
        if (done === total) rating = "excellent";
        else if (done / total >= 0.7) rating = "good";
        else if (done > 0) rating = "okay";
      }
      updatedDay.rating = rating;
    }

    setDays(prev => ({
      ...prev,
      [selectedDate]: updatedDay,
    }));

    setDirty(true);
  }

  /* ===== SAVE TO BACKEND ===== */
  async function saveAllDays() {
    if (!token) return;

    try {
      await saveUserDataApi(token, { days });
      setDirty(false);
      alert("Данные сохранены 💙");
    } catch (err) {
      console.error(err);
      alert("Ошибка сохранения");
    }
  }

  const currentDay = normalizeDay(days[selectedDate]);
  const calendarDays = getLastDaysTodayFirst(7);

  return (
    <div className={"site" + (currentDay.mood ? " mood-" + currentDay.mood : "")}>
      <Header mood={currentDay.mood} />

      <main className="dashboard">
        <div className="dashboard-inner">
          <DaySelector
            selectedDate={selectedDate}
            onSelect={setSelectedDate}
          />

          <section className="trackers-grid">
            <CalendarBars
              days={calendarDays}
              selectedDate={selectedDate}
              onSelect={setSelectedDate}
              moodMap={days}
            />

            <MoodTracker
              mood={currentDay.mood}
              onChange={(value) => updateDay("mood", value)}
            />

            <SleepTracker
              value={currentDay.sleep}
              onChange={(value) =>
                updateDay(
                  "sleep",
                  value === "" ? "" : Math.min(15, Math.max(0, value))
                )
              }
            />

            <AboutTheDay
              value={currentDay.note}
              onChange={(value) => updateDay("note", value)}
            />
          </section>

          <section className="dashboard-section">
            <Habits
              value={currentDay.habits}
              onChange={(value) => updateDay("habits", value)}
            />
          </section>

          <section className="dashboard-section">
            <DaySummary
              mood={currentDay.mood}
              sleep={currentDay.sleep}
              habits={currentDay.habits}
              aboutDay={currentDay.note}
            />
          </section>

          <section className="dashboard-section">
            <WeeklyOverview days={days} />
          </section>

          <section className="dashboard-section">
            <WeeklyReflection />
          </section>

          <section className="dashboard-section save-section">
            <button
              className="save-button"
              disabled={!dirty}
              onClick={saveAllDays}
            >
              💾 Сохранить
            </button>

            {dirty && (
              <div className="unsaved-hint">
                Есть несохранённые изменения
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

/* ===== CALENDAR BARS ===== */
function CalendarBars({ days, selectedDate, onSelect, moodMap }) {
  return (
    <div className="calendar-bars">
      {days.map(day => {
        const mood = moodMap?.[day.key]?.mood;
        const color =
          mood && MOOD_CONFIG[mood]
            ? MOOD_CONFIG[mood].color
            : "#e5e7eb";

        return (
          <div
            key={day.key}
            className={
              "calendar-bar" +
              (day.key === selectedDate ? " active" : "")
            }
            style={{ backgroundColor: color }}
            onClick={() => onSelect(day.key)}
          />
        );
      })}
    </div>
  );
}

/* ===== DAYS GENERATOR ===== */
function getLastDaysTodayFirst(count) {
  const result = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - i
    );

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    result.push({
      key: `${year}-${month}-${day}`,
    });
  }

  return result;
}
