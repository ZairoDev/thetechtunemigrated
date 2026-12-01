import type { Metadata } from "next";
import StaticHtml from "@/components/StaticHtml";
import { loadHtml } from "@/lib/loadHtml";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function Page() {
  return <StaticHtml html={loadHtml("tnc.html")} />;
}
