import type { AnimationEventHandler } from "react";

export type RoodyAnimation =
  | "hidden"
  | "idle"
  | "climb"
  | "wave"
  | "fall"
  | "hit";

type Props = {
  animation: RoodyAnimation;
  onAnimationEnd?: AnimationEventHandler<HTMLDivElement>;
  className?: string;
};

const Roody = ({ animation, onAnimationEnd, className = "" }: Props) => (
  <div
    aria-hidden="true"
    onAnimationEnd={onAnimationEnd}
    className={`roody ${animation === "hidden" ? "" : animation === "idle" ? "hijabi" : animation === "climb" ? "climb play" : animation === "wave" ? "roody-wave" : animation === "fall" ? "land fall" : "land hit"} ${className}`}
  />
);

export default Roody;
