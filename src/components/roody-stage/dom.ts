import { FRAME_HEIGHT, FRAME_WIDTH, type Position } from "./constants";

export function getRoodyPosition(container: HTMLElement, target: HTMLElement): Position {
  const containerRect = container.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  return {
    left: targetRect.left - containerRect.left + targetRect.width / 2 - FRAME_WIDTH / 2,
    top: targetRect.top - containerRect.top - FRAME_HEIGHT + 8,
  };
}

