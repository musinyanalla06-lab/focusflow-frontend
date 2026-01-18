import { useState } from "react";
import { useLang } from "../i18n/useLang";
import "../styles/weekly-reflection.css";

export default function WeeklyReflection({ weekMood, value, onSave }) {
  const { t } = useLang();
  const [text, setText] = useState(value || "");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    if (onSave) onSave(text);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="tracker-card weekly-reflection">
      <h3 className="reflection-title">
        {t("weeklyReflection")}
      </h3>

      {/* ✅ ТОЛЬКО АВТОТЕКСТ */}
      {weekMood && (
        <div className="reflection-auto">
          {t("autoReflection." + weekMood)}
        </div>
      )}

      <div className="reflection-question">
        {t("reflectionQuestion")}
      </div>

      <div className="reflection-hint">
        {t("reflectionHint")}
      </div>

      <textarea
        className="reflection-input"
        placeholder={t("reflectionPlaceholder")}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="reflection-save"
        onClick={handleSave}
      >
        {t("save")}
      </button>

      {saved && (
        <div className="reflection-done">
          {t("reflectionDone")}
        </div>
      )}
    </div>
  );
}
