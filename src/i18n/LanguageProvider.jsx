import { useState } from "react";
import { LanguageContext } from "./LanguageContext";
import { translations } from "./translations";


export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(
    localStorage.getItem("lang") || "en"
  );

  function t(key) {
    const parts = key.split(".");
    let value = translations[lang];

    for (const part of parts) {
      value = value?.[part];
    }

    return value ?? key;
  }

  function changeLang(newLang) {
    setLang(newLang);
    localStorage.setItem("lang", newLang);
  }

  return (
    <LanguageContext.Provider
      value={{
        lang,
        t,
        setLang: changeLang,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
