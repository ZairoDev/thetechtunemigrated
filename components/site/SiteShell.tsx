import type { ReactNode } from "react";
import FloatingCta from "./FloatingCta";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg text-ink antialiased">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <FloatingCta />
    </div>
  );
}
