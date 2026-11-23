import { Link } from "react-router-dom";
import { profile } from "../../lib/content";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../hooks/useLanguage";

const Logo = () => {
  const { t } = useTranslation("common");
  const { isArabic } = useLanguage();

  return (
    <Link to="/" className="flex items-center gap-4 group">
      <span
        className={`relative  grid h-10 w-10 place-items-center overflow-hidden rounded-[14px] bg-foreground font-display text-sm font-bold
        text-ink-foreground transition-transform duration-500 ${isArabic ? "group-hover:rotate-[8deg]" : "group-hover:rotate-[-8deg]"} `}
      >
        <span className="absolute inset-0 bg-spectrum opacity-0 transition-opacity duration-500 group-hover:opacity-100 animate-gradient-pan" />
        <span className="relative">{t(`navigation.${profile.initials}`)}</span>
      </span>
      <span className="hidden font-display text-[15px] font-semibold tracking-tight text-foreground sm:block">
        {t(`navigation.${profile.name}`)}{" "}
      </span>
    </Link>
  );
};

export default Logo;
