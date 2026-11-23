import { Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TimelineItem } from "../../pages/Journey";
import { useTranslation } from "react-i18next";

type Props = { item: TimelineItem; visible: boolean; fromLeft: boolean };

const MileStoneCard = ({ item, visible, fromLeft }: Props) => {
  const { t } = useTranslation("common");
  return (
    <div
      className={cn(
        "relative group order-2 flex flex-col gap-6 overflow-hidden rounded-4xl border p-6 glass transition-all duration-700 hover:-translate-y-2 elevate-soft md:order-none md:gap-8 md:p-12",
        visible
          ? "translate-x-0 opacity-100"
          : cn("opacity-0", fromLeft ? "-translate-x-8" : "translate-x-8"),
      )}
    >
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">{t(item.place)}</p>
        <h2 className="text-2xl font-bold text-foreground">{t(item.title)}</h2>
        <p className="max-w-3xl leading-relaxed text-muted-foreground">
          {t(item.story)}
        </p>
      </div>

      <div className="rounded-3xl border border-primary/25 bg-primary/8 p-5 md:p-8">
        <div className="mb-5 flex items-center gap-3 text-primary">
          <Code2 size={20} />
          <span className="text-sm font-semibold uppercase">
            {t("journey.timeline.effect")}
          </span>
        </div>
        <p className="leading-relaxed text-foreground">{t(item.impact)}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border px-5 py-2 text-sm text-muted-foreground"
          >
            {t(tag)}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MileStoneCard;
