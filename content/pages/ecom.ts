import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "E-commerce website development",
  eyebrow: "Commerce",
  summary:
    "Storefronts built for product clarity, performance and a checkout experience customers can trust.",
  intro:
    "Whether you are launching a new catalogue or rebuilding an existing shop, we design and develop e-commerce sites that stay fast, secure and easy to manage as inventory grows.",
  sections: [
    {
      heading: "Catalogue and product experience",
      body: "Clean product pages, filters and navigation that help shoppers find what they need without friction. We structure content so discovery and SEO work together.",
    },
    {
      heading: "Checkout and operations",
      body: "Reliable cart and checkout flows, payment integrations and admin tooling so orders move from click to fulfilment without drama.",
    },
    {
      heading: "Performance that protects conversion",
      body: "Responsive layouts and careful front-end work keep pages snappy on mobile and desktop — where most abandoned carts start.",
    },
  ],
  benefits: [
    "Product pages ready for SEO and ads",
    "Admin-friendly catalog management",
    "Mobile-first shopping experience",
  ],
  related: [
    { href: "/productdescription", label: "Product descriptions" },
    { href: "/seo", label: "SEO" },
    { href: "/crm", label: "CRM" },
  ],
};

export default data;
