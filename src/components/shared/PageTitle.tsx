import type { TPageTitleProps } from "@/types";
import Reveal from "./Reveal";

const PageTitle = ({
  title,
  styledTitle,
  description,
  className,
  titleClassName,
}: TPageTitleProps) => {
  return (
    <Reveal className={`flex flex-col gap-3 ${className}`}>
      <h1
        className={`text-5xl md:text-7xl font-semibold leading-snug ${titleClassName}`}
      >
        {title}{" "}
        <span className="inline-block relative whitespace-wrap">
          <span className="text-brand-blue animate-gradient-pan">
            {styledTitle}
          </span>
        </span>
      </h1>
      <p className="text-lg max-w-2xl text-muted-foreground my-4 overflow-c">
        {description}
      </p>
    </Reveal>
  );
};

export default PageTitle;
