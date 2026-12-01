import type { Metadata } from "next";
import StaticHtml from "@/components/StaticHtml";
import { loadHtml } from "@/lib/loadHtml";

export const metadata: Metadata = { title: "CRM" };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/css/skins/brk-cyan.css" />
      <StaticHtml html={loadHtml("crm.html")} />
    </>
  );
}
