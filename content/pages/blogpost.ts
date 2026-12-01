import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "Blog post writing",
  eyebrow: "Content",
  summary: "Blogging that supports ranking, traffic and brand trust — not one-off filler posts.",
  intro:
    "Choose blogging services built for steady ranking. We plan topics that attract the right readers, then write posts that improve traffic, substantiate your brand and drive conversions.",
  sections: [
    {
      heading: "What makes our blogging different",
      body: "Social-ready posts, traffic-minded structure, differentiation from competitors and content that builds trust over time.",
    },
    {
      heading: "Influence that converts",
      body: "Influential content is clear, credible and tied to a next step. We write with that conversion path in mind.",
    },
  ],
  benefits: [
    "Social media blogging support",
    "Improved website traffic potential",
    "Stronger brand substance and trust",
    "Content designed to drive conversions",
  ],
  related: [
    { href: "/article", label: "Articles" },
    { href: "/seo", label: "SEO" },
    { href: "/cc", label: "Content creation" },
  ],
};

export default data;
