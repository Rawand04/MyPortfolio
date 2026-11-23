import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { useNavigate } from "react-router-dom";
import { homeContent } from "@/lib/content";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

const CtaCard = () => {
  const navigate = useNavigate();
  const { isArabic } = useLanguage();
  const { t } = useTranslation("home");

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      whileInView={{ opacity: 1, y: 0 }}
      className="relative border bg-accent shadow-accent rounded-3xl p-14 w-full m-auto flex overflow-hidden my-30 glass"
    >
      <div className="absolute right-50 bottom-25 w-80 rounded-full bg-glow-blue blur-[120px]" />
      <div className="absolute right-25 bottom-25 w-100 rounded-full bg-glow-yellow blur-[140px]" />
      <div className="w-full flex flex-col gap-3">
        <h1 className="text-6xl font-display text-foreground font-semibold max-sm:text-[52px] max-sm:text-start">
          {t(homeContent.cta.title)}{" "}
          <span className="inline-block relative">
            <span className="text-brand-blue animate-gradient-pan">
              {t(homeContent.cta.styledTitle)}
            </span>
          </span>
        </h1>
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
    </motion.div>
  );
};

export default CtaCard;
