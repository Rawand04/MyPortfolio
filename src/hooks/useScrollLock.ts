import { useEffect } from "react";

let activeLocks = 0;
let savedStyles: {
  rootOverflow: string;
  bodyOverflow: string;
  bodyPaddingRight: string;
} | null = null;

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const root = document.documentElement;
    const body = document.body;

    if (activeLocks === 0) {
      savedStyles = {
        rootOverflow: root.style.overflow,
        bodyOverflow: body.style.overflow,
        bodyPaddingRight: body.style.paddingRight,
      };

      const scrollbarWidth = window.innerWidth - root.clientWidth;
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        const currentPadding = Number.parseFloat(
          window.getComputedStyle(body).paddingRight,
        );
        body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
      }
    }

    activeLocks += 1;
    return () => {
      activeLocks -= 1;
      if (activeLocks === 0 && savedStyles) {
        root.style.overflow = savedStyles.rootOverflow;
        body.style.overflow = savedStyles.bodyOverflow;
        body.style.paddingRight = savedStyles.bodyPaddingRight;
        savedStyles = null;
      }
    };
  }, [locked]);
}
