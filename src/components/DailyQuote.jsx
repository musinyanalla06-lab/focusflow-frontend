import "./Trackers.css";
import { useMemo } from "react";
import { useLang } from "../i18n/useLang";
import { QUOTES_POOL } from "../data/quotesPool";

/* ===== тип дня ===== */
function getDayType({ mood, energy, rating }) {
  if (!mood && !rating) return "rest";
  if (energy <= 3) return "gentle";
  if (rating === "empty") return "rest";
  if (rating === "okay") return "steady";
  if (rating === "good") return "growth";
  if (rating === "excellent") return "strength";
  return "steady";
}

/* ===== стабильный индекс ===== */
function getStableIndex(seed, length) {
  let hash = 0;
  const str = String(seed);

  for (let i = 0; i < str.length; i++) {
    hash = (hash + str.charCodeAt(i) * (i + 1)) % length;
  }

  return hash;
}

export default function DailyQuote({
  mood,
  energy,
  rating,
  habits = {},
  note = ""
}) {
  const { lang } = useLang();

  const normalizedLang =
    lang === "am"
      ? "hy"
      : typeof lang === "string"
      ? lang.toLowerCase()
      : "en";

  /* ===== значимые итоги ===== */
  const habitsDone = Object.values(habits).filter(Boolean).length;
  const isEvening = note.length > 0;

  const quote = useMemo(() => {
    const type = getDayType({ mood, energy, rating });

    const pool = QUOTES_POOL.filter(
      (q) => q.type === type
    );

    if (!pool.length) return null;

    // 🌿 спокойный, детерминированный seed
    const seed = [
      mood || "none",
      rating || "none",
      habitsDone,
      isEvening ? "evening" : "day"
    ].join("|");

    const index = getStableIndex(seed, pool.length);
    return pool[index];
  }, [mood, energy, rating, habitsDone, isEvening]);

  const text =
    quote?.text?.[normalizedLang] ||
    quote?.text?.en ||
    "";

  if (!text) return null;

  return (
    <div className="quote-card">
      <p className="quote-text">{text}</p>
    </div>
  );
}
