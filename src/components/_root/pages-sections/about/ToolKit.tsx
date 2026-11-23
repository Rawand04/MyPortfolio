import SectionTitle from "@/components/shared/SectionTitle";
import { toolkit, sectionTitles } from "@/lib/content";
import { useTranslation } from "react-i18next";
import Reveal from "@/components/shared/Reveal";

const ToolKit = () => {
  const { t } = useTranslation();

  return (
    <Reveal>
      <SectionTitle
        title={sectionTitles.toolkit.title}
        subTitle={sectionTitles.toolkit.subTitle}
      />

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-10">
        {toolkit.map((item) => (
          <div
            key={item.title}
            className="border p-7 elevate-soft h-full rounded-4xl border-border bg-card glass"
          >
            <p className="eyebrow mb-3">{t(item.title)}</p>

            <ul className="space-y-5">
              {item.items.map((i) => (
                <li
                  key={i}
                  className="text-foreground flex items-center gap-3 text-[15px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-spectrum" />
                  {t(i)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
};

export default ToolKit;
