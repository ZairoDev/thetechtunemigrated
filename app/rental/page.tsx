import type { Metadata } from "next";
import StaticHtml from "@/components/StaticHtml";
import { loadHtml } from "@/lib/loadHtml";

export const metadata: Metadata = { title: "Rental Properties" };

export default function Page() {
  return <StaticHtml html={loadHtml("rental.html")} />;
}
