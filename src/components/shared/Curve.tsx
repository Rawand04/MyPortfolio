import { useId } from "react";

function GradientDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" style={{ stopColor: "var(--blue)" }} />
        <stop offset="55%" style={{ stopColor: "var(--purple)" }} />
        <stop offset="100%" style={{ stopColor: "var(--yellow)" }} />
      </linearGradient>
    </defs>
  );
}

/** Large decorative orbit curves with a travelling dashed accent. */
export function OrbitCurves({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 800"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <GradientDefs id={id} />
      <path
        d="M40 520 C 180 160, 520 60, 760 300"
        stroke={`url(#${id})`}
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M40 520 C 180 160, 520 60, 760 300"
        stroke={`url(#${id})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="4 22"
        className="animate-dash"
      />
      <path
        d="M80 720 C 260 420, 600 420, 780 620"
        stroke={`url(#${id})`}
        strokeOpacity="0.25"
        strokeWidth="1.2"
      />
      <ellipse
        cx="420"
        cy="400"
        rx="330"
        ry="180"
        transform="rotate(-18 420 400)"
        stroke={`url(#${id})`}
        strokeOpacity="0.18"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Hand-drawn-ish swoosh used under highlighted words. */
export function Swoosh({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 24"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
    >
      <GradientDefs id={id} />
      <path
        d="M4 16 C 70 4, 170 2, 296 12"
        stroke={`url(#${id})`}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Soft curved edge for the top of a section. */
export function CurveEdge({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-16 w-full ${className}`}
    >
      <path d="M0 80 C 360 0, 1080 0, 1440 80 Z" fill="currentColor" />
    </svg>
  );
}
