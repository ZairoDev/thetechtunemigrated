export const coreServices = [
  {
    id: "design",
    title: "Product design",
    body: "Professional layouts that convert visitors into leads. We apply current design patterns that encourage clear calls to action.",
    points: ["Conversion-focused layouts", "Brand-consistent UI", "Multi-device design systems"],
  },
  {
    id: "dev",
    title: "Product development",
    body: "Responsive, lag-free products with solid front-end and back-end support so your experience stays fast and maintainable.",
    points: ["Fast, reliable builds", "Clean front-end & back-end", "Easy to maintain after launch"],
  },
  {
    id: "seo",
    title: "SEO services",
    body: "Organic visibility that lasts beyond paid spend — structured optimisation against what search engines reward today.",
    points: ["Technical SEO foundations", "On-page structure", "Content that keeps ranking"],
  },
  {
    id: "social",
    title: "Social media marketing",
    body: "Channel strategies for Facebook, Instagram, Twitter and more — content that clarifies your offer and builds reputation.",
    points: ["Channel planning", "Content calendars", "Audience growth tactics"],
  },
  {
    id: "content",
    title: "Content creation",
    body: "Copy, articles and product narratives written to your brand, with keywords that support discovery and conversion.",
    points: ["Website & product copy", "Blog and article writing", "SEO-aware storytelling"],
  },
  {
    id: "custom",
    title: "Mobile & custom builds",
    body: "Need an app or a product outside the usual brochure site? We shape the stack around the outcome you need.",
    points: ["Custom product builds", "Mobile experiences", "Scoped delivery plans"],
  },
] as const;

export const paths = [
  {
    id: "website",
    label: "A new website",
    hint: "Design + development for a professional presence",
    service: "Website design & development",
  },
  {
    id: "crm",
    label: "CRM / leads",
    hint: "Track customers and close with clearer visibility",
    service: "CRM & lead management",
  },
  {
    id: "shop",
    label: "Online store",
    hint: "E-commerce that sells without friction",
    service: "E-commerce development",
  },
  {
    id: "marketing",
    label: "More traffic",
    hint: "SEO and paid channels that bring buyers",
    service: "SEO & digital marketing",
  },
  {
    id: "content",
    label: "Better content",
    hint: "Copy, blogs and product descriptions that convert",
    service: "Content creation",
  },
] as const;

export const solutions = [
  {
    href: "/crm",
    title: "CRM & lead management",
    body: "Track leads, customers and sales in one system so your team closes with clearer visibility.",
  },
  {
    href: "/ecom",
    title: "E-commerce development",
    body: "Storefronts built for performance, product clarity and a checkout path your customers trust.",
  },
  {
    href: "/rental",
    title: "Rental property platforms",
    body: "Industry-specific sites that reduce friction for listings, bookings and property operations.",
  },
  {
    href: "/cc",
    title: "Content for commerce & blogs",
    body: "Product descriptions, blog posts and articles that strengthen brand presence and SEO.",
  },
] as const;

export const marketing = [
  { title: "SEO", body: "Technical and content optimisation for durable organic growth.", href: "/seo" },
  { title: "Google Ads", body: "Paid search campaigns aimed at qualified demand.", href: "/#contact" },
  { title: "Amazon Ads", body: "Marketplace advertising — launching soon.", href: "/#contact", soon: true },
] as const;

export const reviews = [
  {
    name: "Prerna Verma",
    handle: "@prerna",
    image: "/prerna.jpeg",
    quote:
      "Professional team and a website delivered on time. Finding a committed IT partner was hard before The Tech Tune — they are the best.",
  },
  {
    name: "Ashutosh Gupta",
    handle: "@ashutosh",
    image: "/ashutosh.jpeg",
    quote:
      "Best website development experience I have had. Supportive team throughout. Truly grateful for the result.",
  },
  {
    name: "Nityam Mehrotra",
    handle: "@nityam",
    image: "/nityam.jpeg",
    quote: "Happy I chose this organisation. Highly recommend them for serious digital work.",
  },
  {
    name: "David",
    handle: "@david",
    image: "",
    quote: "Professional delivery on schedule. One of the best companies to get a website done right.",
  },
  {
    name: "Dimitra",
    handle: "@dimitra",
    image: "/dimitra.jpeg",
    quote: "Efficient, quick and user-friendly. Strong satisfaction with the services they promised.",
  },
  {
    name: "KiKi",
    handle: "@kiki",
    image: "/kiki.jpeg",
    quote: "Genuine company. Received the desired website within the agreed timeline. Great development team.",
  },
  {
    name: "Mehmat",
    handle: "@mehmat",
    image: "",
    quote:
      "Wanted a website for my start-up. They deliver great work at a pocket-friendly cost. After-sales support stays helpful.",
  },
] as const;

export const faqs = [
  {
    q: "How fast can we start?",
    a: "Most projects begin within a few days of scoping. Share what you need and we outline timeline, milestones and next steps.",
  },
  {
    q: "Do you handle both design and development?",
    a: "Yes. We can take a project from layout through build, launch and ongoing marketing or content support.",
  },
  {
    q: "Can you improve an existing website?",
    a: "Absolutely. We audit performance, UX and SEO first, then recommend a focused plan instead of a full rebuild when that is enough.",
  },
  {
    q: "What do you need from us to quote?",
    a: "A short brief: goals, pages or features, references you like, and any deadline. Use the contact form or call us directly.",
  },
] as const;
