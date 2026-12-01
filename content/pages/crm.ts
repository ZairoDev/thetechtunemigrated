import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "CRM & lead management",
  eyebrow: "Software",
  summary:
    "Keep leads, customers and sales in one place so your team can progress with clearer visibility every day.",
  intro:
    "Typical CRM software helps your business move faster by tracking leads, existing customers and the sales process together. The Tech Tune builds and configures CRM systems that cut manual work and surface the numbers that matter.",
  sections: [
    {
      heading: "Lead distribution that stays organised",
      body: "Assign and route leads with clear ownership so opportunities do not stall between team members. Distribution rules keep follow-ups consistent as volume grows.",
    },
    {
      heading: "Dashboard-first visibility",
      body: "See pipeline health, open tasks and conversion signals on a single dashboard. Less switching between spreadsheets means faster decisions.",
    },
    {
      heading: "Sales tracking with a clear path",
      body: "Track potential sales, targets and shortfalls so you know where to improve. Automated reporting reduces error-prone manual updates.",
    },
  ],
  benefits: [
    "Fewer dropped leads between handoffs",
    "Clearer reporting without heavy admin",
    "A sales process your team can actually follow",
  ],
  related: [
    { href: "/ecom", label: "E-Commerce" },
    { href: "/seo", label: "SEO" },
    { href: "/#contact", label: "Talk to us" },
  ],
};

export default data;
