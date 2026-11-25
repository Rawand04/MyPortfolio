import { Button } from "../../../ui/button";
import SectionTitle from "../../../shared/SectionTitle";
import ProjectGrid from "./ProjectGrid";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { sectionTitles } from "@/lib/content";
import { useLanguage } from "@/hooks/useLanguage";
import Reveal from "@/components/shared/Reveal";

const RecentsWork = () => {
  const navigate = useNavigate();
  const { t } = useTranslation("common");
  const { isArabic } = useLanguage();
  return (
    <Reveal amount={0.2}>
      <div className="flex justify-between items-end max-sm:flex-col max-sm:items-start gap-6 mb-10">
        <div>
          <SectionTitle
            title={sectionTitles.recentWork.title}
            subTitle={sectionTitles.recentWork.subTitle}
          />
        </div>
        <Button
          onClick={() => navigate("/projects")}
          variant="secondary"
          size="lg"
        >
          {t(sectionTitles.recentWork.button)} {isArabic ? <ArrowLeft /> : <ArrowRight />}
        </Button>
      </div>
      <ProjectGrid limit={2} />
    </Reveal>
  );
};

export default RecentsWork;
