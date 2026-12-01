import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "Product description writing",
  eyebrow: "Commerce content",
  summary: "Product copy that builds trust, ranks better and works as sales language — not a feature dump.",
  intro:
    "Get product descriptions done optimally with The Tech Tune. Strong descriptions create trust, improve SEO, work as sales copy, paint a positive mental picture and drive calls to action.",
  sections: [
    {
      heading: "Why product descriptions matter",
      body: "Shoppers decide from words as much as images. Vague specs lose sales; precise, persuasive descriptions close the gap between interest and purchase.",
    },
    {
      heading: "Experienced write-ups for catalogues",
      body: "We scale voice and detail across SKUs so your storefront feels consistent while each product still has a distinct pitch.",
    },
  ],
  benefits: [
    "Creates trust with clear, honest detail",
    "Improved SEO for product discovery",
    "Works as sales copy, not just specs",
    "Builds a positive mental picture",
    "Encourages the right call to action",
  ],
  related: [
    { href: "/ecom", label: "E-Commerce" },
    { href: "/cc", label: "Content creation" },
    { href: "/seocontent", label: "SEO content" },
  ],
};

export default data;
