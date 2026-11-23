import SectionTitle from "@/components/shared/SectionTitle";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";
import {
  sectionTitles,
  sideQuestCards,
  sideQuestProjectsButton,
} from "@/lib/content";
import Reveal from "@/components/shared/Reveal";

const SideQuests = () => {
  const { t } = useTranslation("common");
  const { isArabic } = useLanguage();
  const navigate = useNavigate();

  return (
    <Reveal className="space-y-4 my-20">
      <SectionTitle
        title={sectionTitles.sideQuests.title}
        subTitle={sectionTitles.sideQuests.subTitle}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
        {sideQuestCards.map((card, index) => (
          <div
            key={index}
            className="relative group flex flex-col rounded-4xl border p-8 gap-4 glass elevate-soft"
          >
            <h2 className="text-lg font-semibold text-foreground">
              {t(card.title)}
            </h2>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              {t(card.description)}
            </p>
          </div>
        ))}
      </div>

      <Button
        variant="primary"
        className="font-display mt-10"
        onClick={() => navigate("/projects")}
      >
        {t(sideQuestProjectsButton)} {isArabic ? <ArrowLeft /> : <ArrowRight />}
      </Button>
    </Reveal>
  );
};

export default SideQuests;
