import i18n from "i18next";
import HttpBackend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

i18n
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    lng: localStorage.getItem("language") || "ru",
    fallbackLng: "ru",
    supportedLngs: ["ru", "en", "tj"],
    ns: ["Localization"],
    defaultNS: "Localization",
    backend: {
      // в папке en файл называется Localizaton.json
      loadPath: (lngs) =>
        lngs[0] === "en"
          ? "/Language/en/Localizaton.json"
          : "/Language/{{lng}}/{{ns}}.json",
    },
    interpolation: { escapeValue: false },
  });

export default i18n;