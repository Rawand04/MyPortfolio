import { useTranslation } from "react-i18next";

type Language = "en" | "ar";

export const useLanguage = () => {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage as Language;

  const isArabic = currentLanguage === "ar";
  const isEnglish = currentLanguage === "en";

  const changeLanguage = async (lang: Language) => {
    await i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const toggleLanguage = () => {
    changeLanguage(isArabic ? "en" : "ar");
  };

  return {
    currentLanguage,
    isArabic,
    isEnglish,
    toggleLanguage,
  };
};
