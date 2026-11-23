import PageHeader from "@/components/shared/PageHeader";
import { journeyContent, journeyPage } from "@/lib/content";
import Achievemants from "../pages-sections/journey/Achievemants";
import JourneyTimeLine from "../pages-sections/journey/JourneyTimeLine";

export const timeline = journeyContent.timeline;
export type TimelineItem = (typeof timeline)[number];

const Journey = () => {
  return (
    <div>
      {/* <PageHeader content={journeyPage} /> */}
      <JourneyTimeLine />
      <Achievemants />
    </div>
  );
};

export default Journey;
