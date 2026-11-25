import { useTranslation } from "react-i18next";
import type { TPageHeaderProps } from "@/types";
import Reveal from "./Reveal";

const PageHeader = ({ content, className }: TPageHeaderProps) => {
  const { t } = useTranslation();

  return (
    <div className="relative mt-20 mb-10">
      <Reveal className={`flex flex-col gap-3 ${className}`}>
        <h1 className={`text-5xl md:text-7xl font-semibold leading-snug `}>
          {t(content.title)}{" "}
          <span className="inline-block relative whitespace-wrap">
            <span className="text-brand-blue animate-gradient-pan">
              {t(content.styledTitle)}
            </span>
          </span>
        </h1>
        <p className="text-lg max-w-2xl text-muted-foreground my-4 overflow-c">
          {t(content.description)}
        </p>
      </Reveal>
    </div>
  );
};

export default PageHeader;
