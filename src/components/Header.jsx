/* eslint-disable no-unused-vars */
import "./Header.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../i18n/useLang";
import { useAuth } from "../context/useAuth";
import { MOOD_CONFIG } from "../utils/moodConfig";

const ACCOUNTS_KEY = "knownAccounts";
const SWITCH_PIN_KEY = "switchPin";

export default function Header({ mood }) {
  const { t, lang, setLang } = useLang();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [accountMode, setAccountMode] = useState(false);

  const [pinMode, setPinMode] = useState(false);
  const [createPinMode, setCreatePinMode] = useState(false);
  const [changePinMode, setChangePinMode] = useState(false);

  const [pinInput, setPinInput] = useState("");
  const [newPinInput, setNewPinInput] = useState("");
  const [targetAccount, setTargetAccount] = useState(null);

  const menuRef = useRef(null);

  /* ===== SETTINGS ===== */
  const [showMotivation, setShowMotivation] = useState(
    localStorage.getItem("showMotivation") !== "false"
  );
  const [reduceMotion, setReduceMotion] = useState(
    localStorage.getItem("reduceMotion") === "true"
  );
  const [compactMode, setCompactMode] = useState(
    localStorage.getItem("compactMode") === "true"
  );

  /* ===== ✅ ACCOUNTS STATE (ВАЖНО) ===== */
  const [accounts, setAccounts] = useState(() =>
    JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || []
  );

  /* ===== CLOSE ALL ===== */
  function closeAll() {
    setOpen(false);
    setAccountMode(false);
    setPinMode(false);
    setCreatePinMode(false);
    setChangePinMode(false);
    setPinInput("");
    setNewPinInput("");
    setTargetAccount(null);
  }
  

  /* ===== EFFECTS ===== */
  useEffect(() => {
    localStorage.setItem("showMotivation", showMotivation);
  }, [showMotivation]);

  useEffect(() => {
    localStorage.setItem("reduceMotion", reduceMotion);
    document.body.classList.toggle("reduce-motion", reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    localStorage.setItem("compactMode", compactMode);
    document.body.classList.toggle("compact-mode", compactMode);
  }, [compactMode]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        closeAll();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function toggleLang() {
    setLang(lang === "ru" ? "en" : lang === "en" ? "hy" : "ru");
  }

  /* ===== ACCOUNTS ===== */
  function requestSwitch(account) {
    const savedPin = localStorage.getItem(SWITCH_PIN_KEY);
    setTargetAccount(account);
    setAccountMode(false);

    if (!savedPin) {
      setCreatePinMode(true);
    } else {
      setPinMode(true);
    }
  }

  function saveNewPin() {
    if (pinInput.length < 4) {
      alert(t("pin.tooShort"));
      return;
    }
    localStorage.setItem(SWITCH_PIN_KEY, pinInput);
    setPinInput("");
    setCreatePinMode(false);
    setPinMode(true);
  }

  function confirmPin() {
    const savedPin = localStorage.getItem(SWITCH_PIN_KEY);
    if (pinInput === savedPin) {
      switchToAccount(targetAccount);
    } else {
      alert(t("pin.wrong"));
    }
  }

  function startChangePin() {
    setPinMode(false);
    setChangePinMode(true);
    setPinInput("");
    setNewPinInput("");
  }

  function confirmChangePin() {
    const savedPin = localStorage.getItem(SWITCH_PIN_KEY);
    if (pinInput !== savedPin) {
      alert(t("pin.wrong"));
      return;
    }
    if (newPinInput.length < 4) {
      alert(t("pin.tooShort"));
      return;
    }
    localStorage.setItem(SWITCH_PIN_KEY, newPinInput);
    setChangePinMode(false);
    setPinMode(true);
    setPinInput("");
    setNewPinInput("");
  }

  function resetPin() {
    localStorage.removeItem(SWITCH_PIN_KEY);
    setPinMode(false);
    setCreatePinMode(true);
    setPinInput("");
  }

  function switchToAccount(account) {
    document.body.classList.remove("compact-mode", "reduce-motion");
    localStorage.setItem("focusflow_token", account.token);
    localStorage.setItem("user", JSON.stringify(account));
    window.location.reload();
  }

  /* ===== ✅ FIX: удаление СРАЗУ ===== */
  function removeAccount(id) {
    const ok = window.confirm(t("removeAccountConfirm"));
    if (!ok) return;
  
    setAccounts(prev => {
      const updated = prev.filter(a => a.id !== id);
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(updated));
      return updated;
    });
  }  

  const today = new Date();
  const weekday = today.toLocaleDateString(lang, { weekday: "short" });
  const date = today.toLocaleDateString(lang, {
    day: "numeric",
    month: "short",
  });

  const moodColor =
    mood && MOOD_CONFIG[mood] ? MOOD_CONFIG[mood].color : "#e5e7eb";

    useEffect(() => {
      if (!moodColor) return;
    
      const rgb = moodColor
        .replace("#", "")
        .match(/.{2}/g)
        .map(x => parseInt(x, 16))
        .join(",");
    
      document.body.style.setProperty("--mood-rgb", rgb);
    }, [moodColor]);    

  if (!user) return null;

  return (
      <header
        className="app-header"
        style={{
          borderBottom: `3px solid ${moodColor}`,
        }}
      >
      <div className="header-left">
        <span className="header-brand">FocusFlow</span>
        <span className="header-date">
          {weekday} · {date}
        </span>
      </div>

      <div className={`header-center ${showMotivation ? "" : "hidden"}`}>
        {t("headerMotivation")}
      </div>

      <div className="header-right" ref={menuRef}>
        <button className="header-icon" onClick={toggleLang}>🌍</button>

        <button
          className={`header-icon ${open ? "active" : ""}`}
          onClick={() => {
            setOpen(!open);
            setAccountMode(false);
          }}
        >
          ⚙️
        </button>

        <div className={`settings-dropdown ${open ? "open" : ""}`}>
          {/* DEFAULT */}
          {!accountMode && !pinMode && !createPinMode && !changePinMode && (
            <>
              <div className="profile-mini">
                <div className="avatar">👤</div>
                <div>
                  <div className="name">{user.name || "User"}</div>
                  <div className="email">{user.email || ""}</div>
                </div>
              </div>

              <div className="dropdown-divider" />

              <Switch label={t("showMotivation")} value={showMotivation} onChange={setShowMotivation} />
              <Switch label={t("reduceMotion")} value={reduceMotion} onChange={setReduceMotion} />
              <Switch label={t("compactMode")} value={compactMode} onChange={setCompactMode} />

              <div className="dropdown-divider" />

              <button onClick={() => setAccountMode(true)}>
                🔁 {t("switchAccount")}
              </button>

              <button
                className="danger"
                onClick={() => {
                  document.body.classList.remove("compact-mode", "reduce-motion");
                  logout();
                  navigate("/login", { replace: true });
                }}
              >
                {t("logout")}
              </button>
            </>
          )}

          {/* ACCOUNT LIST */}
          {accountMode && (
            <>
              <div className="accounts-title">{t("switchAccount")}</div>

              {accounts.map(acc => {
                const isActive = acc.id === user.id;
                return (
                  <div key={acc.id} className={`account-item ${isActive ? "active" : ""}`}>
                    <button
                      className="account-main"
                      disabled={isActive}
                      onClick={() => requestSwitch(acc)}
                    >
                      👤 {acc.name || acc.email}
                      {isActive && " ⭐"}
                    </button>

                    {!isActive && (
                      <button
                        className="account-remove"
                        onClick={() => removeAccount(acc.id)}
                        title={t("remove")}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                );
              })}

              <button onClick={() => setAccountMode(false)}>
                ← {t("pin.back")}
              </button>
            </>
          )}

          {/* PIN-блоки — без изменений */}
        </div>
      </div>
    </header>
  );
}

/* SWITCH */
function Switch({ label, value, onChange }) {
  return (
    <label className="switch-row">
      <span>{label}</span>
      <span
        className={`switch ${value ? "on" : ""}`}
        onClick={() => onChange(!value)}
      >
        <span className="thumb" />
      </span>
    </label>
  );
}
