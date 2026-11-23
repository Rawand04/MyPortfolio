import SectionTitle from "@/components/shared/SectionTitle";
import PageTitle from "@/components/shared/PageTitle";
import { journeyContent, journeyPage } from "@/lib/content";
import { useTranslation } from "react-i18next";
import AchievementCTA from "./AchievementCTA";
import AchievementsGrid from "./AchievementsGrid";
import Reveal from "@/components/shared/Reveal";

const Achievemants = () => {
  const { t } = useTranslation("common");

  return (
    <Reveal>
      <SectionTitle title={t(journeyContent.achievements.sectionTitle)} />
      <PageTitle
        title={t(journeyContent.achievements.title)}
        styledTitle={t(journeyContent.achievements.styledTitle)}
        description={t(journeyPage.description)}
        titleClassName="text-5xl!"
      />
      <AchievementsGrid />
      <AchievementCTA />
    </Reveal>
  );
};

export default Achievemants;
