// M x y is “move the pen to this point” (no drawing).
// L x y is “draw a straight line to this point”.
// C x1 y1, x2 y2, x y is “draw a smooth curve to (x, y), bent by two control points”. The control points pull the curve toward them but the line doesn’t pass through them.

import { cn } from "@/lib/utils";

const BULGE = 32;
const sign = (i: number) => (i % 2 === 0 ? 1 : -1);

function buildPath(i: number, total: number) {
  const prevX = 50 + BULGE * sign(i - 1);
  const nextX = 50 + BULGE * sign(i);
  const top =
    i === 0 ? "M50 0 L50 50" : `M${prevX} 0 C ${prevX} 25, 50 25, 50 50`;
  const bottom =
    i === total - 1 ? "" : ` M50 50 C 50 75, ${nextX} 75, ${nextX} 100`;
  return top + bottom;
}

type Props = { index: number; total: number; visible: boolean };

const TimelineConnector = ({ index, total, visible }: Props) => {
  const d = buildPath(index, total);
  const odd = index % 2 === 1;

  return (
    <div className="relative h-full self-stretch">
      {/* 1. gray base track */}
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <path
          d={d}
          stroke="var(--color-border)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* 2. gradient line that draws down */}
      <div data-visible={visible} className="draw-down absolute inset-0">
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient
              id={`tl-${index}`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="0"
              y2="100"
            >
              <stop
                offset="0%"
                style={{ stopColor: odd ? "var(--purple)" : "var(--blue)" }}
              />
              <stop
                offset="100%"
                style={{ stopColor: odd ? "var(--blue)" : "var(--purple)" }}
              />
            </linearGradient>
          </defs>
          <path
            d={d}
            stroke={`url(#tl-${index})`}
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* 3. numbered dot */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span
          className={cn(
            "relative grid h-11 w-11 place-items-center rounded-full border-4 border-background font-display text-xs font-bold transition-colors duration-700",
            visible
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground",
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
};

export default TimelineConnector;
