import { useTranslation } from "react-i18next";
import { homeContent } from "@/lib/content";
import Reveal from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const WhatIDo = () => {
  const { t } = useTranslation("home");
  const navigate = useNavigate();

  return (
    <Reveal amount={0.2} className="flex flex-col gap-14 mt-70 mb-30">
      <div data-roody-target className="w-fit">
        <Reveal>
          <p className="text-[50px] lg:text-[64px] leading-snug text-foreground font-semibold">
            {t("hero.who")}
          </p>
        </Reveal>
      </div>

      <p className="text-lg lg:text-xl text-muted-foreground">
        <span className="font-black">{t(homeContent.hero.name)} </span>{" "}
        {t(homeContent.hero.description)}
      </p>

      <div className="flex gap-4 flex-wrap">
        <Button variant="primary" onClick={() => navigate("/projects/")}>
          {t(homeContent.hero.selectedWork)}
        </Button>
        <Button variant="secondary" onClick={() => navigate("/about/")}>
          {t(homeContent.hero.story)}
        </Button>
      </div>
    </Reveal>
  );
};

export default WhatIDo;
