import { useEffect, useMemo, useRef, useState } from "react";
import "../styles/about-day.css";
import { useLang } from "../i18n/useLang";

const PROMPTS_KEYS = [
  "prompt.grateful",
  "prompt.lighter",
  "prompt.hard",
  "prompt.remember"
];

export default function AboutTheDay({ value = "", onChange }) {
  const { t } = useLang();
  const [isSaved, setIsSaved] = useState(false);
  const timerRef = useRef(null);

  const hour = new Date().getHours();
  const isEvening = hour >= 20;

  const prompt = useMemo(() => {
    const index =
      new Date().toDateString().length %
      PROMPTS_KEYS.length;
    return t(PROMPTS_KEYS[index]);
  }, [t]);

  useEffect(() => {
    if (!value) return;

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setIsSaved(true);
    }, 600);

    return () => clearTimeout(timerRef.current);
  }, [value]);

  const isSaving = value && !isSaved;

  return (
    <div className={`tracker-card about-day ${isEvening ? "evening" : ""}`}>
      <h3>
        {t("aboutDay")} {isEvening && "🌙"}
      </h3>

      {!value && (
        <div className="about-day-prompt">
          {isEvening ? t("aboutDayEvening") : prompt}
        </div>
      )}

      <textarea
        placeholder={t("")}
        value={value}
        onChange={(e) => {
          setIsSaved(false);
          onChange(e.target.value);
        }}
        rows={4}
      />

      {isSaving && (
        <div className="about-day-status saving">
          {t("saving")}
        </div>
      )}

      {isSaved && (
        <div className="about-day-status saved">
          {t("saved")}
        </div>
      )}
    </div>
  );
}
