import { journeyContent } from "@/lib/content";
import AchievementsCard from "./AchievementsCard";

const AchievementsGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {journeyContent.achievementCards.map((item, index) => (
        <AchievementsCard content={item} key={index} />
      ))}
    </div>
  );
};

export default AchievementsGrid;
