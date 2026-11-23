import { useLanguage } from "@/hooks/useLanguage";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { journeyContent } from "@/lib/content";
import { useTranslation } from "react-i18next";

const AchievementCTA = () => {
  const navigate = useNavigate();
  const { t } = useTranslation("common");
  const { isArabic } = useLanguage();
  return (
    <div className="relative group flex max-sm:flex-col max-sm:text-center rounded-4xl border p-7 gap-8 elevate-soft bg-card mt-20 max-w-2xl m-auto items-center my-20">
      <div className="bg-highlight text-black h-15 w-30 flex items-center justify-center rounded-2xl">
        <Trophy />
      </div>
      <div>
        <p className="eyebrow">{t(journeyContent.achievements.unlocked)}</p>
        <p className="font-semibold text-lg">
          {t(journeyContent.achievements.description)}
        </p>
      </div>
      <Button onClick={() => navigate("/projects")}>
        {t(journeyContent.achievements.button)}{" "}
        {isArabic ? <ArrowLeft /> : <ArrowRight />}
      </Button>
    </div>
  );
};

export default AchievementCTA;
