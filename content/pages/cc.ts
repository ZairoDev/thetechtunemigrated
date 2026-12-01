import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "Content creation",
  eyebrow: "Writing & media",
  summary:
    "Words, articles and product narratives shaped for your brand — and for the audiences you need to reach.",
  intro:
    "We believe in the power of words customised to your business. Content paired with images and video creates a lasting impression. Our writers follow quality standards and search norms so every piece supports growth.",
  sections: [
    {
      heading: "Content that clarifies decisions",
      body: "Good copy removes doubt. We write so prospects understand what you offer and why it fits — then take the next step.",
    },
    {
      heading: "Short-tail and long-tail coverage",
      body: "Keyword strategy that balances discovery with readable prose. No stuffing — just structured language that converts.",
    },
    {
      heading: "Formats across the funnel",
      body: "From landing pages and blogs to product descriptions and articles, we match tone and depth to where the reader is in their journey.",
    },
  ],
  benefits: [
    "Brand-consistent voice across channels",
    "SEO-aware without sounding robotic",
    "Formats ready for web, commerce and social",
  ],
  related: [
    { href: "/blogpost", label: "Blog posts" },
    { href: "/article", label: "Articles" },
    { href: "/productdescription", label: "Product descriptions" },
    { href: "/websitecontent", label: "Website content" },
  ],
};

export default data;
