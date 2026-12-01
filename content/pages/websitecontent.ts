import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "Website content writing",
  eyebrow: "Content",
  summary: "Page copy that explains who you are, what you offer and why visitors should act.",
  intro:
    "Website content is the foundation of online success. We write homepage, about, service and landing copy so visitors understand your value quickly and feel confident contacting you.",
  sections: [
    {
      heading: "Why quality web content matters",
      body: "Thin or generic pages lose trust. Clear, specific language improves conversion, supports SEO and makes design work harder for you.",
    },
    {
      heading: "What we deliver",
      body: "Structured sections, benefit-led headlines and CTAs aligned with each page’s job — from first impression to enquiry.",
    },
  ],
  benefits: [
    "Message clarity across key pages",
    "Tone matched to your brand",
    "Ready for design and development handoff",
  ],
  related: [
    { href: "/cc", label: "Content creation" },
    { href: "/seo", label: "SEO" },
    { href: "/productdescription", label: "Product descriptions" },
  ],
};

export default data;
