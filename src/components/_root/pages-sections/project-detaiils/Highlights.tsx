import { CircleCheck } from "lucide-react";
import { projectDetailUI as content } from "@/lib/content";
import { useTranslation } from "react-i18next";

type HighlightsProps = {
  highlights: readonly string[];
};

const Highlights = ({ highlights }: HighlightsProps) => {
  const { t } = useTranslation("common");

  return (
    <div className="flex flex-col col-span-4 max-sm:col-span-2 rounded-4xl border p-7 gap-4 elevate-soft bg-card h-fit">
      <p className="eyebrow">{t(content.highlights)}</p>

      <p className="text-3xl font-semibold font-display">
        {t(content.highlightTitle)}
      </p>

      <ul className="space-y-2">
        {highlights.map((item) => (
          <li
            key={item}
            className="text-muted-foreground text-md flex gap-2 items-center"
          >
            <CircleCheck className="text-brand-blue h-5 w-5 shrink-0" />
            {t(item)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Highlights;
