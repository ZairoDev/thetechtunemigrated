import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "SEO services",
  eyebrow: "Digital marketing",
  summary:
    "Organic visibility that compounds — technical foundations, content structure and ongoing optimisation.",
  intro:
    "Investing in SEO helps you earn better returns on digital spend. We improve how search engines understand your pages so the right visitors find you, and keep showing up after campaigns pause.",
  sections: [
    {
      heading: "Visibility that builds trust",
      body: "Strong rankings and clear snippets make your business easier to choose. We focus on durable organic presence, not short-lived tricks.",
    },
    {
      heading: "Technical and on-page work",
      body: "Site structure, speed signals, metadata and content hierarchy — the practical work that search systems reward.",
    },
    {
      heading: "Content that keeps ranking",
      body: "We pair optimisation with writing that answers real queries, so pages stay useful to people and engines alike.",
    },
  ],
  benefits: [
    "Clearer path to qualified organic traffic",
    "Work that continues delivering after ads stop",
    "Alignment with content and web development teams",
  ],
  related: [
    { href: "/seocontent", label: "SEO content" },
    { href: "/blogpost", label: "Blog posts" },
    { href: "/websitecontent", label: "Website content" },
  ],
};

export default data;
