import { Link, useLocation, useNavigate } from "react-router-dom";
import { navLinks } from "../../../lib/content";
import Logo from "../../shared/Logo";
import ThemeToggleBtn from "../../shared/ThemeToggleBtn";
import LanguageSwitchBtn from "../../shared/LanguageSwitchBtn";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { MenuIcon, X } from "lucide-react";

const SiteHeader = () => {
  const navigate = useNavigate();
  const { t } = useTranslation("common");
  const { pathname } = useLocation();
  if (!pathname) return;
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [openSideMenu, setOpenSideMenu] = useState(false);

  return (
    <div className="sticky z-10 top-6 w-full ">
      <div
        className={`flex justify-between my-6 px-4 py-3 max-w-6xl ${
          scrolled ? "glass elevate-float" : "border border-transparent"
          } relative items-center transition-all duration-500 m-auto rounded-full `}
      >
        {/* logo  */}
        <div>
          <Logo />
        </div>

        <nav
          id="site-navigation"
          aria-label={t("navigation.main", { defaultValue: "Main navigation" })}
          className={`flex items-center gap-8 max-lg:absolute max-lg:left-0 max-lg:right-0 max-lg:top-full max-lg:z-50 max-lg:h-auto
             max-lg:flex-row max-lg:gap-1 max-lg:overflow-x-auto max-lg:rounded-2xl max-lg:bg-background max-lg:px-2 max-lg:py-2
             max-lg:shadow-xl max-lg:transition-all max-lg:duration-200
             ${openSideMenu ? "max-lg:visible max-lg:translate-y-2 max-lg:opacity-100" : "max-lg:invisible max-lg:pointer-events-none max-lg:-translate-y-1 max-lg:opacity-0"}`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpenSideMenu(false)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap
        ${
          pathname === link.to
            ? "bg-accent text-foreground"
            : "text-muted-foreground hover:text-foreground"
        }
      `}
            >
              {t(`navigation.${link.label}`)}
            </Link>
          ))}
        </nav>

        {/* action btns  */}
        <div className="flex gap-2">
          {/* theme */}
          <ThemeToggleBtn />
          {/* lang  */}
          <LanguageSwitchBtn />
          {/* contact  */}
          <button
            onClick={() => navigate("/contact")}
            className="rounded-full bg-foreground text-background px-4 py-2 hover:-translate-y-1 transition-all duration-400"
          >
            {t("navigation.contact")}
          </button>

          <button
            aria-label={t("navigation.openMenu", { defaultValue: "Open menu" })}
            aria-controls="site-navigation"
            aria-expanded={openSideMenu}
            onClick={() => setOpenSideMenu((open) => !open)}
            className="lg:hidden"
          >
            {openSideMenu ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SiteHeader;
