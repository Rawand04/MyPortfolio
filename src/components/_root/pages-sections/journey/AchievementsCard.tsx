import { Badge } from "@/components/ui/badge";
import type { TAchievement } from "@/types";
import { Trophy } from "lucide-react";
import { useTranslation } from "react-i18next";

const AchievementsCard = ({ content }: TAchievement) => {
  const { t } = useTranslation("common");

  return (
    <div className="relative group flex flex-col rounded-4xl border p-7 gap-4 overflow-hidden hover:-translate-y-2 transition-all duration-500 elevate-soft bg-card">
      <span className="absolute rounded-full bg-glow-yellow opacity-0 group-hover:opacity-75 h-50 w-50 blur-2xl transition-all duration-500 bottom-34 left-103" />
      <div className="flex justify-between">
        <p className="eyebrow">2024</p>
        <Badge>
          <Trophy /> {t(content.rank)}
        </Badge>
      </div>
      <div className="space-y-1">
        <h3 className="text-foreground font-semibold text-xl">
          {t(content.title)}
        </h3>
        <p className="text-sm text-muted-foreground">{t(content.subtitle)}</p>
      </div>
      <p className="text-md text-muted-foreground">{t(content.description)}</p>
      <div className="flex gap-4 items-center">
        <div className="rounded-full py-1 px-2 border text-muted-foreground text-sm">
          React
        </div>
        <div className="rounded-full py-1 px-2 border text-muted-foreground text-sm">
          React
        </div>
        <div className="rounded-full py-1 px-2 border text-muted-foreground text-sm">
          React
        </div>
      </div>
    </div>
  );
};

export default AchievementsCard;
