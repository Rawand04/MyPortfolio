import { Link, useLocation } from "react-router-dom";
import { profile } from "../../../lib/content";
import Logo from "../../shared/Logo";
import { ArrowUpRight, ArrowUpLeft } from "lucide-react";
import { useLanguage } from "../../../hooks/useLanguage";
import { useTranslation } from "react-i18next";

const SiteFooter = () => {
  const { isArabic } = useLanguage();
  const { pathname } = useLocation();
  const { t } = useTranslation("common");
  return (
    <div className="max-w-6xl mx-auto my-10 flex flex-col gap-8 flex-wrap">
      <div className="flex justify-between items-center  max-sm:flex-col gap-10">
        <div className="flex flex-col gap-4 max-sm:text-center max-sm:items-center">
          <Logo />
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            {t("footer.bio")}
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          {profile.socials.map((link, index) => (
            <Link
              to={link.href}
              key={index}
              target="_blank"
              className="group flex items-center gap-1 text-sm leading-relaxed text-muted-foreground hover:text-foreground transition-all duration-300"
            >
              {link.label}
              {isArabic ? (
                <ArrowUpLeft
                  size={16}
                  className="group-hover:-translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                />
              ) : (
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                />
              )}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex justify-between text-xs leading-relaxed text-muted-foreground max-sm:justify-center gap-6 items-center">
        <p>© {t(`navigation.${profile.name}`)}.</p>

        {pathname !== "/contact" && (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {t("footer.thanksForPlaying")}{" "}
            <Link to="/contact" className="text-foreground hover:underline">
              {t("footer.continue")}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default SiteFooter;
