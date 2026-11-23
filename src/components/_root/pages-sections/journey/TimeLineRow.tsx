import { useInView } from "@/hooks/useInView";
import type { TimelineItem } from "../../pages/Journey";
import MileStoneCard from "./MileStoneCard";
import MileStoneDate from "./MileStoneDate";
import TimeLineConnector from "./TimeLineConnector";
import { useScreenSize } from "@/hooks/useScreenSize";

type Props = { item: TimelineItem; index: number; total: number };

const TimeLineRow = ({ item, index, total }: Props) => {
  const { ref, visibile } = useInView<HTMLDivElement>();
  const cardOnLeft = index % 2 === 0;
  const { isDesktop } = useScreenSize();

  const card = (
    <MileStoneCard item={item} visible={visibile} fromLeft={cardOnLeft} />
  );
  const date = (
    <MileStoneDate
      item={item}
      visible={visibile}
      align={cardOnLeft ? "left" : "right"}
    />
  );
  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-center gap-6 py-8 md:min-h-105 md:grid-cols-[1fr_200px_1fr] md:gap-0 md:py-0"
    >
      {cardOnLeft ? card : date}

      {isDesktop && (
        <TimeLineConnector index={index} total={total} visible={visibile} />
      )}
      {cardOnLeft ? date : card}
    </div>
  );
};

export default TimeLineRow;
