import { useCallback, useRef, useState, type AnimationEvent } from "react";
import type { RoodyAnimation } from "@/components/shared/Roody";
import { useScrollLock } from "@/hooks/useScrollLock";
import type { Position } from "./constants";
import { getRoodyPosition } from "./dom";

export function useRoodyController() {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeTarget = useRef(-1);
  const started = useRef(false);
  const busy = useRef(false);
  const movingRef = useRef(false);

  const [position, setPosition] = useState<Position | null>(null);
  const [moving, setMoving] = useState(false);
  const [animation, setAnimation] = useState<RoodyAnimation>("hidden");
  const [atStartButton, setAtStartButton] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  useScrollLock(moving || ["climb", "wave", "hit"].includes(animation));

  /** Start moving now; the target position is refreshed when the hop ends. */
  const beginMove = useCallback(
    (target: HTMLElement, apply: (pos: Position) => void) => {
      const container = containerRef.current;
      if (!container) return;
      busy.current = true;
      apply(getRoodyPosition(container, target));
    },
    [],
  );

  const startAtButton = useCallback(
    (reset = false) => {
      if (busy.current && !reset) return;
      const button =
        containerRef.current?.querySelector<HTMLElement>("[data-roody-start]");
      if (!button) return;

      if (reset) {
        activeTarget.current = -1;
        movingRef.current = false;
        setMoving(false);
      }
      beginMove(button, (pos) => {
        started.current = true;
        setAtStartButton(true);
        setPosition(pos);
        if (reset) setResetKey((k) => k + 1);
        setAnimation("climb");
      });
    },
    [beginMove],
  );

  const hopTo = useCallback(
    (target: HTMLElement, index: number) =>
      beginMove(target, (pos) => {
        activeTarget.current = index;
        movingRef.current = true;
        setAtStartButton(false);
        setPosition(pos);
        setMoving(true);
      }),
    [beginMove],
  );

  const play = useCallback(() => void startAtButton(true), [startAtButton]);

  const onMoveComplete = useCallback(() => {
    if (!movingRef.current) return;
    const container = containerRef.current;
    const target = container?.querySelectorAll<HTMLElement>(
      "[data-roody-target]",
    )[activeTarget.current];
    if (container && target) setPosition(getRoodyPosition(container, target));
    movingRef.current = false;
    setMoving(false);
    setAnimation("hit");
  }, []);

  const onAnimationEnd = useCallback(
    (e: AnimationEvent<HTMLDivElement>) => {
      if (animation === "climb" && e.animationName === "climb") {
        setAnimation("wave");
      } else if (
        (animation === "wave" && e.animationName === "wave") ||
        (animation === "hit" && e.animationName === "hit")
      ) {
        setAnimation("idle");
        busy.current = false;
      }
    },
    [animation],
  );

  return {
    containerRef,
    position,
    moving,
    animation,
    atStartButton,
    resetKey,
    play,
    startAtButton,
    hopTo,
    onMoveComplete,
    onAnimationEnd,
    refs: { busy, started, activeTarget },
  };
}
