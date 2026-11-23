import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import commonEN from "../locales/en/common.json";
import homeEN from "../locales/en/home.json";

import commonAR from "../locales/ar/common.json";
import homeAR from "../locales/ar/home.json";

const updateDocumentDirection = (lang: string) => {
  const isRTL = lang === "ar";

  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? "rtl" : "ltr";
};

updateDocumentDirection(i18n.language);

i18n.on("languageChanged", updateDocumentDirection);

const savedLanguage = localStorage.getItem("language") ?? "en";

i18n.use(initReactI18next).init({
  lng: savedLanguage,
  fallbackLng: "en",

  resources: {
    en: {
      common: commonEN,
      home: homeEN,
    },
    ar: {
      common: commonAR,
      home: homeAR,
    },
  },

  interpolation: {
    escapeValue: false,
  },

  defaultNS: "common",
});

export default i18n;
