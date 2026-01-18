import { useLang } from "../i18n/useLang";

export default function LanguageSwitcher() {
  const { lang, changeLanguage } = useLang();

  return (
    <div className="lang-switcher">
      <button
        onClick={() => changeLanguage("ru")}
        disabled={lang === "ru"}
      >
        RU
      </button>

      <button
        onClick={() => changeLanguage("hy")}
        disabled={lang === "hy"}
      >
        HY
      </button>

      <button
        onClick={() => changeLanguage("en")}
        disabled={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}
