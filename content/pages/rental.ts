import type { ServicePageData } from "@/components/site/ServicePage";

const data: ServicePageData = {
  title: "Rental property development",
  eyebrow: "Vertical solutions",
  summary:
    "Industry-specific websites that reduce friction for listings, enquiries and day-to-day rental operations.",
  intro:
    "Rental businesses face unique gaps — listings, availability, amenities and trust. We follow sector-specific patterns so your site addresses those challenges instead of forcing a generic brochure template.",
  sections: [
    {
      heading: "Design shaped for property seekers",
      body: "Layouts that put listings, photos and key amenities first. Visitors should understand availability and next steps within seconds.",
    },
    {
      heading: "Development for real operations",
      body: "From enquiry forms to listing management, we build the flows your team actually uses — not features that look good in a demo and gather dust.",
    },
    {
      heading: "Research, promotion and growth",
      body: "We align site structure with how people search for rentals, then support promotion so listings reach the right audience.",
    },
  ],
  benefits: [
    "Clear listing presentation",
    "Enquiry paths that convert browsers into leads",
    "A foundation ready for SEO and paid campaigns",
  ],
  related: [
    { href: "/crm", label: "CRM" },
    { href: "/seo", label: "SEO" },
    { href: "/websitecontent", label: "Website content" },
  ],
};

export default data;
