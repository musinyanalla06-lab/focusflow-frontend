import "./SettingsModal.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SettingsModal({ onClose }) {
  const [tab, setTab] = useState("profile");
  const navigate = useNavigate();

  function switchAccount() {
    localStorage.removeItem("isAuth");
    navigate("/login", { replace: true });
  }

  return (
    <div
      className="settings-overlay"
      onClick={onClose}
    >
      <div
        className="settings-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="settings-header">
          <span>Настройки</span>
          <button onClick={onClose}>✕</button>
        </div>

        <div className="settings-tabs">
          <button
            className={tab === "profile" ? "active" : ""}
            onClick={() => setTab("profile")}
          >
            Профиль
          </button>
          <button
            className={tab === "prefs" ? "active" : ""}
            onClick={() => setTab("prefs")}
          >
            Персональные
          </button>
        </div>

        <div className="settings-content">
          {tab === "profile" && (
            <>
              <p><strong>Пользователь:</strong> Demo User</p>
              <p><strong>Email:</strong> demo@mail.com</p>

              <button
                className="danger-btn"
                onClick={switchAccount}
              >
                🔁 Переключить аккаунт
              </button>
            </>
          )}

          {tab === "prefs" && (
            <>
              <label>
                <input type="checkbox" defaultChecked />
                Показывать мотивацию в хедере
              </label>

              <label>
                <input type="checkbox" />
                Уменьшить анимации
              </label>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
