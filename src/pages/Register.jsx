import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../i18n/useLang";
import { useAuth } from "../context/useAuth";
import AuthLayout from "../components/AuthLayout";

export default function Register() {
  const navigate = useNavigate();
  const { t, lang, setLang } = useLang();
  const { register, login } = useAuth();

  const [show, setShow] = useState(false);
  const [error, setError] = useState(null); // храним КЛЮЧ

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    const name = e.target.name.value.trim();
    const loginValue = e.target.login.value.trim();
    const password = e.target.password.value;

    try {
      await register({
        name,
        ...(loginValue.includes("@")
          ? { email: loginValue }
          : { phone: loginValue }),
        password,
      });

      await login({ login: loginValue, password });
      navigate("/dashboard");
    } catch (err) {
      if (err?.message === "User already exists") {
        setError("auth.userExists");
      } else {
        setError("auth.registerError");
      }
    }
  }

  return (
    <AuthLayout
      subtitle={t("auth.register")}
      footerText={t("auth.haveAccount")}
      footerLink="/login"
      footerLinkText={t("login")}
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
          name="name"
          placeholder={t("auth.name")}
          required
        />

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

        <button className="auth-button" type="submit">
          {t("auth.register")}
        </button>
      </form>
    </AuthLayout>
  );
}
