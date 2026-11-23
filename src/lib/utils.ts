export { cn } from "cn";

export const parallax = (depth: number) => ({
  transform: `translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth}px), 0)`,
  transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
});
