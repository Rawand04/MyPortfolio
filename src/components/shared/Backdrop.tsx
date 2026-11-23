export function Backdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden "
    >
      {/* <div className="absolute -left-40 -top-40 h-155 w-155 rounded-full bg-glow-blue blur-[120px] animate-drift" />
      <div className="absolute -right-48 top-24 h-140 w-140 rounded-full bg-glow-purple blur-[130px] animate-drift-slow" /> */}
    </div>
  );
}
