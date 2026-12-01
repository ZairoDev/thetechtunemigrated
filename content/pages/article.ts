import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "Article writing",
  eyebrow: "Content",
  summary: "In-depth articles that position your expertise and support long-term search visibility.",
  intro:
    "Articles give your brand room to teach, compare and persuade. We research topics your audience cares about and deliver pieces that read cleanly while supporting SEO goals.",
  sections: [
    {
      heading: "Authority without fluff",
      body: "Structured sections, clear claims and practical detail — writing that earns attention instead of filling word counts.",
    },
    {
      heading: "Aligned with your funnel",
      body: "Thought-leadership, how-tos or product education: we match depth and CTA to the role each article plays.",
    },
  ],
  benefits: [
    "Topics chosen for relevance and search intent",
    "Clean editing ready to publish",
    "Internal links that support site architecture",
  ],
  related: [
    { href: "/blogpost", label: "Blog posts" },
    { href: "/seocontent", label: "SEO content" },
    { href: "/cc", label: "Content creation" },
  ],
};

export default data;
