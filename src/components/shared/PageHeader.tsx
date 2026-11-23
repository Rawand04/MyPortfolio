import { useTranslation } from "react-i18next";
import { cn } from "cn";
import PageTitle from "./PageTitle";
import type { TPageHeaderProps } from "@/types";

const PageHeader = ({ content, className }: TPageHeaderProps) => {
  const { t } = useTranslation();

  return (
    <div className="relative mt-20 mb-10">
      <PageTitle
        title={t(content.title)}
        styledTitle={t(content.styledTitle)}
        description={t(content.description)}
        className={cn(`max-w-4xl`, className)}
      />

    </div>
  );
};

export default PageHeader;