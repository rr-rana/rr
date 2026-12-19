export type PricingPackage = {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  delivery: string;
  cta: string;
  recommended?: boolean;
};

export const pricingPackages: PricingPackage[] = [
  {
    id: "website",
    name: "Website",
    price: 300,
    description:
      "A professional online presence for individuals, brands, and businesses.",
    features: [
      "Business & corporate websites",
      "Personal portfolios & landing pages",
      "Custom responsive UI/UX design",
      "Modern animations and interactions",
      "Contact & enquiry forms",
      "SEO & performance optimization",
      "Google Analytics integration",
      "Domain & deployment setup",
      "Unlimited revisions",
      "30 days of post-launch support",
    ],
    delivery: "1–2 weeks",
    cta: "Get Started",
  },
  {
    id: "web-application",
    name: "Web Application",
    price: 1200,
    description:
      "Custom business applications designed to simplify operations and help businesses grow.",
    recommended: true,
    features: [
      "Startup MVPs & business applications",
      "E-commerce & online stores",
      "CRM & business management systems",
      "Booking & appointment platforms",
      "Custom frontend and backend",
      "Authentication & admin dashboards",
      "Database & third-party integrations",
      "Payment gateway integration",
      "Unlimited revisions",
      "60 days of post-launch support",
    ],
    delivery: "3–6 weeks",
    cta: "Start a Project",
  },
  {
    id: "saas-advanced",
    name: "SaaS & Advanced Solutions",
    price: 3500,
    description:
      "Advanced digital products for businesses with complex requirements and long-term growth plans.",
    features: [
      "Subscription-based SaaS platforms",
      "Multi-vendor marketplaces",
      "Multi-tenant applications",
      "Advanced business management systems",
      "Custom software architecture",
      "Recurring payments & billing systems",
      "Role-based access & permissions",
      "Business automation & reporting",
      "Cloud deployment & monitoring",
      "Unlimited revisions",
      "90 days of post-launch support",
    ],
    delivery: "6–12 weeks",
    cta: "Discuss Your Project",
  },
];

export const additionalServices = [
  { name: "Bug Fixing", price: 50 },
  { name: "Landing Page", price: 150 },
  { name: "Figma to Next.js", price: 200 },
  { name: "Shopify Development", price: 300 },
  { name: "API Integration", price: 100 },
  { name: "E-commerce Development", price: 700 },
  { name: "Mobile App Development", price: 1000 },
  { name: "Custom SaaS Development", price: 1500 },
  {
    name: "Website Maintenance",
    price: 150,
    monthly: true,
    detail: "up to 8 hours",
  },
];

export const pricingContent = {
  title: "Pricing & Packages",
  subtitle: "Simple, transparent pricing for businesses of all sizes.",
  startingAtLabel: "Starting at",
  deliveryLabel: "Estimated delivery:",
  recommendedLabel: "Recommended",
  additionalServicesTitle: "Additional Services",
  customQuote: {
    id: "custom",
    label: "Custom Project",
    title: "Custom Package",
    price: "Custom Pricing",
    description:
      "Have a unique idea or specific requirements? Let's build a personalized solution around your goals, timeline, and budget.",
    features: [
      "Tailored project requirements",
      "Flexible budget & timeline",
      "Web & mobile application development",
      "Existing application improvements",
      "Custom integrations & automation",
      "Long-term development partnerships",
      "Unlimited revisions",
      "Personalized maintenance & support",
    ],
    cta: "Get a Custom Quote",
  },
  disclaimer:
    "All prices are in USD. Final pricing depends on project requirements and complexity. Unlimited revisions apply within the agreed project scope. Hosting, domains, and third-party service fees are excluded.",
};

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);

export const packageOptions = [
  ...pricingPackages.map(({ id, name, price }) => ({
    id,
    label: `${name} — ${pricingContent.startingAtLabel.toLowerCase()} ${formatPrice(price)}`,
  })),
  { id: pricingContent.customQuote.id, label: pricingContent.customQuote.label },
];

export const packageContactHref = (id: string) =>
  `/contact?package=${encodeURIComponent(id)}#contact`;
