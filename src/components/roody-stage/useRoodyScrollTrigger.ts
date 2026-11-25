import { useEffect, type RefObject } from "react";
import { TRIGGER_RATIO } from "./constants";

type Args = {
  containerRef: RefObject<HTMLElement | null>;
  busy: RefObject<boolean>;
  started: RefObject<boolean>;
  activeTarget: RefObject<number>;
  startAtButton: () => void;
  hopTo: (target: HTMLElement, index: number) => void;
};

export function useRoodyScrollTrigger({
  containerRef,
  busy,
  started,
  activeTarget,
  startAtButton,
  hopTo,
}: Args) {
  useEffect(() => {
    let prevY = window.scrollY; //current scroll position

    const onScroll = () => {
      const down = window.scrollY > prevY;
      prevY = window.scrollY;
      if (!down || busy.current) return;

      if (!started.current) return startAtButton();

      const container = containerRef.current;
      if (!container) return;
      const targets = [
        ...container.querySelectorAll<HTMLElement>("[data-roody-target]"),
      ];

      for (let i = activeTarget.current + 1; i < targets.length; i++) {
        const rect = targets[i].getBoundingClientRect();
        if (rect.bottom <= 0) {
          activeTarget.current = i; // already scrolled past, skip
          continue;
        }
        if (rect.top <= window.innerHeight * TRIGGER_RATIO)
          hopTo(targets[i], i);
        break;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [containerRef, busy, started, activeTarget, startAtButton, hopTo]);
}
