import { useRef, type MouseEvent } from "react";
import { Swoosh } from "../../../shared/Curve";
import { Button } from "../../../ui/button";
import PlayerCard from "./PlayerCard";
import QuestLog from "./QuestLog";
import { homeContent } from "@/lib/content";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Reveal from "@/components/shared/Reveal";
import { useScreenSize } from "@/hooks/useScreenSize";

const Hero = () => {
  const { isDesktop } = useScreenSize();
  const divRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation("home");
  const clamp = (v: number, min: number, max: number) =>
    Math.min(max, Math.max(min, v));
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = divRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clamp((e.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
    const y = clamp((e.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
    el.style.setProperty("--mx", String(x));
    el.style.setProperty("--my", String(y));
  };
  const navigate = useNavigate();

  return (
    <Reveal
      onMouseMove={onMove}
      className="flex m-auto mt-20 mb-10 leading-none max-sm:flex-col"
    >
      <div className="w-full lg:w-1/2 flex flex-col gap-5">
        <h1 className="text-[50px] lg:text-[76px] font-display text-foreground font-semibold">
          {t(homeContent.hero.title)}{" "}
          
        </h1>
        <p className="text-lg lg:text-xl text-muted-foreground my-4">
          {t(homeContent.hero.description)}
        </p>

        <div className="flex gap-4 flex-wrap">
          <Button variant="primary" onClick={() => navigate("/projects/")}>
            {t(homeContent.hero.selectedWork)}
          </Button>
          <Button variant="secondary" onClick={() => navigate("/achievements/")}>
            {t(homeContent.hero.story)}
          </Button>
        </div>
      </div>
      {isDesktop && (
        <div
          ref={divRef}
          className="relative h-120 w-1/2  overflow-hidden"
        >
          <PlayerCard />
          <QuestLog />
        </div>
      )}
    </Reveal>
  );
};

export default Hero;
