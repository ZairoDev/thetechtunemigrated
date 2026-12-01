import type { Metadata } from "next";
import StaticHtml from "@/components/StaticHtml";
import { loadHtml } from "@/lib/loadHtml";

export const metadata: Metadata = { title: "Product Descriptions" };

export default function Page() {
  return <StaticHtml html={loadHtml("productdescription.html")} />;
}
