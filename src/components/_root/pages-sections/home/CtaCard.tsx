import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { homeContent } from "@/lib/content";
import { useTranslation } from "react-i18next";
import Reveal from "@/components/shared/Reveal";

const CtaCard = () => {
  const { isArabic } = useLanguage();
  const { t } = useTranslation("home");

  return (
    <Reveal
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative border bg-accent shadow-accent rounded-3xl p-14 w-full m-auto flex overflow-hidden my-30 glass"
    >
      <div data-roody-target className="w-full flex flex-col gap-3">
        <div>
          <h1 className="text-6xl text-foreground font-semibold max-sm:text-[34px] leading-snug max-sm:text-start">
            {t(homeContent.cta.title)}{" "}
            <span className="inline-block relative">
              <span className="text-brand-blue animate-gradient-pan">
                {t(homeContent.cta.styledTitle)}
              </span>
            </span>
          </h1>
        </div>
        <p className="text-lg text-muted-foreground my-4">
          {t(homeContent.cta.description)}
        </p>
        <div className="flex gap-4 flex-wrap">
          <Button
            variant="default"
            onClick={() =>
              window.location.assign("mailto:abuhasnehrawand@gmail.com")
            }
          >
            {t(homeContent.cta.button)}{" "}
            {isArabic ? <ArrowLeft /> : <ArrowRight />}
          </Button>
        </div>
      </div>
    </Reveal>
  );
};

export default CtaCard;
