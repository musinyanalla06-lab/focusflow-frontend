import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../i18n/useLang";
import { useAuth } from "../context/useAuth";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const navigate = useNavigate();
  const { t, lang, setLang } = useLang();
  const { login } = useAuth();

  const [show, setShow] = useState(false);
  const [error, setError] = useState(null); // ключ

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      await login({
        login: e.target.login.value,
        password: e.target.password.value,
      });
      navigate("/dashboard");
    } catch {
      setError("auth.wrongCredentials");
    }
  }

  return (
    <AuthLayout
      subtitle={t("login")}
      footerText={t("auth.noAccount")}
      footerLink="/register"
      footerLinkText={t("auth.register")}
    >
      <div className="auth-lang">
        <button onClick={() => setLang("en")} className={lang === "en" ? "active" : ""}>🇬🇧</button>
        <button onClick={() => setLang("ru")} className={lang === "ru" ? "active" : ""}>🇷🇺</button>
        <button onClick={() => setLang("hy")} className={lang === "hy" ? "active" : ""}>🇦🇲</button>
      </div>

      {error && <div className="auth-error">{t(error)}</div>}

      <form onSubmit={handleSubmit}>
        <input
          className="auth-input"
          name="login"
          placeholder={t("auth.emailOrPhone")}
          required
        />

        <div className="password-field">
          <input
            className="auth-input"
            type={show ? "text" : "password"}
            name="password"
            placeholder={t("auth.password")}
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShow(!show)}
          >
            {show ? t("auth.hide") : t("auth.show")}
          </button>
        </div>

        <button className="auth-button">
          {t("login")}
        </button>
      </form>
    </AuthLayout>
  );
}
