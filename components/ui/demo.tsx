"use client";

import Cabinet from "@/components/ui/cabinet";

export default function CabinetDemo() {
  return (
    <div className="w-full h-screen bg-background">
      <Cabinet
        className="w-full h-full"
        style={{ aspectRatio: "auto" }}
        aria-label="A rack of twelve blades: the pointer's height pulls the nearest ones out on their rails, the farther the less."
      />
    </div>
  );
}
