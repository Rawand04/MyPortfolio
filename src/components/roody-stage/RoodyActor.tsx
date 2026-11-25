import { motion } from "motion/react";
import Roody, { type RoodyAnimation } from "@/components/shared/Roody";
import type { Position } from "./constants";
import type { AnimationEvent } from "react";

type Props = {
  position: Position;
  moving: boolean;
  animation: RoodyAnimation;
  atStartButton: boolean;
  onMoveComplete: () => void;
  onAnimationEnd: (e: AnimationEvent<HTMLDivElement>) => void;
};

const spring = { type: "spring", stiffness: 125, damping: 18 } as const;

export default function RoodyActor({
  position,
  moving,
  animation,
  atStartButton,
  onMoveComplete,
  onAnimationEnd,
}: Props) {
  return (
    <motion.div
      initial={false}
      animate={{ ...position, y: moving ? [0, -90, 0] : 0 }}
      transition={{
        left: spring,
        top: spring,
        y: moving ? { duration: 0.8, ease: "easeInOut" } : { duration: 0 },
      }}
      onAnimationComplete={onMoveComplete}
      className={`pointer-events-none absolute ${atStartButton ? "z-1" : "z-20"} ${
        animation === "hidden" ? "invisible" : ""
      }`}
    >
      <Roody
        animation={animation}
        className="home-title-roody"
        onAnimationEnd={onAnimationEnd}
      />
    </motion.div>
  );
}
