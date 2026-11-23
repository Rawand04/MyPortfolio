import { timeline } from "../../pages/Journey";
import TimeLineRow from "./TimeLineRow";
import Reveal from "@/components/shared/Reveal";

const JourneyTimeLine = () => {
  return (
    <Reveal className="mx-auto max-w-6xl my-20">
      {timeline.map((item, i) => (
        <TimeLineRow
          key={item.year}
          item={item}
          index={i}
          total={timeline.length}
        />
      ))}
    </Reveal>
  );
};

export default JourneyTimeLine;
