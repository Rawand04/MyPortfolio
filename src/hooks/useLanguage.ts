import { useEffect } from "react";
import { useTranslation } from "react-i18next";

type Language = "en" | "ar";

export const useLanguage = () => {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage as Language;

  const isArabic = currentLanguage === "ar";
  const isEnglish = currentLanguage === "en";

  useEffect(() => {
    const html = document.documentElement;

    html.lang = currentLanguage;
    html.dir = isArabic ? "rtl" : "ltr";

    html.classList.toggle("font-arabic", isArabic);
    html.classList.toggle("font-latin", isEnglish);
  }, [currentLanguage, isArabic, isEnglish]);

  const changeLanguage = async (lang: Language) => {
    await i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const toggleLanguage = async () => {
    await changeLanguage(isArabic ? "en" : "ar");
  };

  return {
    currentLanguage,
    isArabic,
    changeLanguage,
    toggleLanguage,
  };
};
