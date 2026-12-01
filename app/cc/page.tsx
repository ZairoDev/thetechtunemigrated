import type { Metadata } from "next";
import StaticHtml from "@/components/StaticHtml";
import { loadHtml } from "@/lib/loadHtml";

export const metadata: Metadata = { title: "Content Creation" };

export default function Page() {
  return <StaticHtml html={loadHtml("cc.html")} />;
}
