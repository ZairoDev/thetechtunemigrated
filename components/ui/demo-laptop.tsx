"use client";

import { Laptop } from "@/components/ui/laptop";

export default function LaptopDemo() {
  return (
    <div className="w-full h-screen bg-background">
      <Laptop style={{ width: "100%", height: "100%", aspectRatio: "auto" }} />
    </div>
  );
}
