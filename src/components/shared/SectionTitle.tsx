import { useTranslation } from "react-i18next";
import Reveal from "./Reveal";

type TitleProps = {
  title?: string;
  subTitle?: string;
};

const SectionTitle = ({ title, subTitle }: TitleProps) => {
  const { t } = useTranslation();

  return (
    <Reveal className="flex flex-col gap-6">
      <span className="eyebrow">{t(title ?? "")}</span>

      <div className="text-4xl leading-[1.08] font-semibold text-foreground md:text-5xl" data-roody-target>
        {t(subTitle ?? "")}
      </div>
    </Reveal>
  );
};

export default SectionTitle;
