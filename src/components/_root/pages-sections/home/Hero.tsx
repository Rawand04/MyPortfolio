import { useState } from "react";
import { Button } from "../../../ui/button";
import useSound from "use-sound";

import Reveal from "@/components/shared/Reveal";
import pop from "@/assets/sounds/pop.mp3";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { useRoodyPlay } from "@/components/roody-stage/RoodyPlayContext";

const Hero = () => {
  const [play] = useSound(pop, { volume: 0.5 });
  const [showScrollHint, setShowScrollHint] = useState(false);
  const playRoody = useRoodyPlay();
  const { t } = useTranslation("home");

  const handlePlayClick = () => {
    play();
    setShowScrollHint(true);
    playRoody();
  };

  return (
    <Reveal className="flex m-auto items-start mt-[20%] leading-none max-sm:flex-col h-full">
      <div className="w-full items-center flex flex-col gap-10">
        <div className="relative">
          <h1 className="text-[50px] lg:text-[76px] text-center leading-snug tracking-wider text-foreground font-semibold">
            {t("hero.title")}
            <span className="text-brand-blue"> {t("hero.styledTitle")}</span>
          </h1>
        </div>

        <div className="wrap">
          <Button
            data-roody-start
            className="text-2xl w-fit"
            size="xl"
            onClick={handlePlayClick}
          >
            {t("hero.playBtn")}
          </Button>
          {showScrollHint && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="pointer-events-none absolute left-1/2 top-full z-10 mt-3 flex -translate-x-1/2 flex-col items-center gap-1 whitespace-nowrap text-sm text-muted-foreground"
            >
              <span> {t("hero.scroll")}</span>
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ChevronDown aria-hidden="true" size={18} />
              </motion.span>
            </motion.div>
          )}
        </div>
      </div>
    </Reveal>
  );
};

export default Hero;
