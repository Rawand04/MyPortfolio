import { cn } from "@/lib/utils";
import type { TimelineItem } from "../../pages/Journey";
import { useTranslation } from "react-i18next";

type Props = { item: TimelineItem; visible: boolean; align: "left" | "right" };

const MileStoneDate = ({ item, visible, align }: Props) => {
  const { t } = useTranslation("common");
  return (
    <div
      className={cn(
        "order-1 flex flex-col gap-2 text-center transition-opacity duration-700 delay-150 md:order-none md:gap-4",
        align === "right" ? "md:text-right" : "md:text-left",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      <p className="eyebrow">{t(item.chapter)}</p>
      <p className="font-bold text-4xl font-display text-brand-yellow md:text-7xl">{item.year}</p>
      <p className="text-muted-foreground italic">“{t(item.takeaway)}”</p>
    </div>
  );
};

export default MileStoneDate;
