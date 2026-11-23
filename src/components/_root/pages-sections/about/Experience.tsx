import SectionTitle from "@/components/shared/SectionTitle";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { experienceContent } from "@/lib/content";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";
import { useNavigate } from "react-router-dom";
import Reveal from "@/components/shared/Reveal";

const Experience = () => {
  const { t } = useTranslation("common");
  const { isArabic } = useLanguage();
  const navigate = useNavigate();

  return (
    <Reveal className="space-y-4">
      <div className="flex justify-between mb-10 max-sm:flex-col gap-4">
        <SectionTitle
          title={experienceContent.sectionTitle}
          subTitle={experienceContent.sectionSubtitle}
        />
        <Button
          variant="secondary"
          size="lg"
          className="glass"
          onClick={() => navigate("/journey")}
        >
          {t(experienceContent.button)}{" "}
          {isArabic ? <ArrowLeft /> : <ArrowRight />}
        </Button>
      </div>
      <div className="flex flex-col">
        {experienceContent.entries.map((entry, index) => (
          <div
            key={index}
            className="grid grid-cols-4 border-y py-10 px-5 max-sm:flex-col max-sm:flex hover:bg-card/60 transition-all duration-700"
          >
            <div className="text-muted-foreground">{t(entry.period)}</div>
            <div>
              <p className="font-bold text-2xl">{t(entry.role)}</p>
              <p className="text-muted-foreground">{t(entry.team)}</p>
            </div>
            <div className="col-span-2 text-muted-foreground">
              {t(entry.description)}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
};

export default Experience;
