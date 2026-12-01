import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "SEO-optimised content",
  eyebrow: "Content",
  summary: "Affordable, search-aware writing that builds brand awareness without sacrificing readability.",
  intro:
    "An SEO content writer researches intent, chooses language that engines understand and still keeps the human reader first. We produce content that can build a brand and create awareness — not keyword soup.",
  sections: [
    {
      heading: "What SEO content writers do",
      body: "Map queries to pages, structure headings, weave keywords naturally and keep every piece useful enough to earn links and return visits.",
    },
    {
      heading: "Brand awareness through content",
      body: "Consistent publishing on topics your market cares about trains both people and algorithms to associate those topics with you.",
    },
  ],
  benefits: [
    "Intent-matched topics",
    "Natural keyword coverage",
    "Copy that supports on-page SEO work",
  ],
  related: [
    { href: "/seo", label: "SEO services" },
    { href: "/websitecontent", label: "Website content" },
    { href: "/blogpost", label: "Blog posts" },
  ],
};

export default data;
