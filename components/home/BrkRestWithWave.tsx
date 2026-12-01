"use client";

import type { ReactNode } from "react";
import { WaveMesh } from "@/components/ui/wave-mesh";

/** Solutions→footer shell — WaveMesh bg matches About palette. */
export default function BrkRestWithWave({ children }: { children: ReactNode }) {
  return (
    <div className="tt-brk-rest">
      <WaveMesh
        className="w-full text-white"
        colors={["#06070a", "#c9d6ea", "#B85AA8"]}
        crests
      >
        {children}
      </WaveMesh>
    </div>
  );
}
