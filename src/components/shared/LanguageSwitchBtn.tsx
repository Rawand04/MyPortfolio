import { useLanguage } from "../../hooks/useLanguage";

const LanguageSwitchBtn = () => {
  const { isArabic, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="w-10 h-10 font-bold
        outline outline-muted-foreground rounded-full p-2 hover:outline-primary transition-all duration-400 hover:rotate-15"
    >
      {isArabic ? "En" : "ع"}
    </button>
  );
};

export default LanguageSwitchBtn;
