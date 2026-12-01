import type { ReactNode } from "react";

/** Solutions shell — solid black→white shade gradient, no WaveMesh dots. */
export default function BrkRestGradient({ children }: { children: ReactNode }) {
  return (
    <div
      className="tt-brk-rest relative isolate overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #050505 0%, #121212 35%, #1a1a1a 55%, #0a0a0a 75%, #050505 100%)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,rgba(255,255,255,0.08),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_50%_at_50%_100%,rgba(0,0,0,0.55),transparent_60%)]"
      />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
