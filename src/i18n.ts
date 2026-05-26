import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";

const lang = localStorage.getItem("language")?.split("-")[0] || "en";

i18n
  .use(initReactI18next)
  .use(Backend)
  .init({
    lng: lang,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
