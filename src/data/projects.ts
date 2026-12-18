import type { ServiceKey } from "./site";

export interface Project {
  slug: string;
  service: ServiceKey;
  title: string;
  category: string;
  url: string;
  screen: string;
  app?: "am" | "fw";
  color: string;
  overview: string;
  challenge: string;
  role: string;
  solution: string;
  technical: string;
  outcome: string;
  features: string[];
  stack: string[];
}

export const projects: Project[] = [
  {
    slug: "everlili-final-wish",
    service: "saas",
    title: "EverLili Final Wish",
    category: "SaaS · Digital legacy planning",
    url: "https://finalwish.everlili.com/",
    screen: "finalwish",
    color: "#d2d9c9",
    overview:
      "A subscription platform for a US business that helps people organize final wishes and share important documents with family.",
    challenge:
      "Families need a way to find important information when it matters. The person making the plan still needs control over who can see it.",
    role: "I worked across the web interface, database, file storage, subscriptions and communications, and connected the platform to its mobile app.",
    solution:
      "I built separate paths for individuals, families and partner organizations. Members can record wishes in stages, invite family and schedule reminders to revisit their plan.",
    technical:
      "A paid subscription and an invitation grant different kinds of access. The platform needs to check both membership and document access when a relative opens a shared file.",
    outcome:
      "Members can maintain a plan in one account, return to it from a phone and share it with the people they choose.",
    features: [
      "Individual and family plans",
      "Authentication and account management",
      "Family invitations and shared wishes",
      "Document management and trust planning",
      "Stripe subscriptions",
      "Corporate and partner accounts",
      "Email, SMS and scheduled reminders",
      "Customer support and mobile integration",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "Twilio",
      "Cloudflare R2",
      "Railway",
    ],
  },
  {
    slug: "alinemart",
    service: "ecommerce",
    title: "AlineMart",
    category: "E-commerce · Web platform",
    url: "https://www.alinemart.com/",
    screen: "alinemart",
    color: "#e8dccf",
    overview:
      "A custom storefront and operations dashboard that connect product discovery, checkout and order management.",
    challenge:
      "Shoppers need to find products across a large catalog, even if they misspell a query. The team needs to manage offers, orders and shipping without losing sight of the customer journey.",
    role: "I developed storefront and administration features, integrated backend APIs and connected the web platform with the shopping app.",
    solution:
      "I paired fuzzy search with filters and recommendations, then connected the cart to promotions and delivery calculations. The dashboard brings orders and sales funnel data together.",
    technical:
      "Cart totals change as customers update the order, apply a promotion or change their destination. The checkout has to reconcile these changes with current shipping rules.",
    outcome:
      "Customers can move from search to a priced order, and staff have one place to review purchases, manage products and follow campaign activity.",
    features: [
      "Catalog and advanced filters",
      "Fuzzy search and recommendations",
      "Cart and checkout",
      "Dynamic shipping",
      "Campaigns and customer feedback",
      "Orders and administration",
      "Sales funnel and Google Analytics",
      "Meta Pixel, Conversions API and mobile integration",
    ],
    stack: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Cloudflare",
      "Railway",
    ],
  },
  {
    slug: "everlili",
    service: "ecommerce",
    title: "EverLili",
    category: "Shopify · E-commerce",
    url: "https://everlili.com/",
    screen: "everlili",
    color: "#eadbd6",
    overview:
      "A custom Shopify storefront for a US company offering floral services and digital legacy planning.",
    challenge:
      "Ordering flowers for a particular location and choosing a planning subscription are very different tasks. Both needed a clear route from the same storefront.",
    role: "I customized the Shopify theme, developed Liquid sections and built the handoff from the marketing site to Final Wish.",
    solution:
      "I built product recommendations, pickup and delivery choices, plus dedicated pages that explain membership options and link to the planning portal.",
    technical:
      "Delivery eligibility depends on location. I added ZIP code validation to the delivery flow so shoppers can check availability before completing an order.",
    outcome:
      "Customers can check delivery options, compare plans and access their Final Wish account from the same brand website.",
    features: [
      "Custom theme and Liquid sections",
      "Product recommendations",
      "Delivery and pickup selection",
      "ZIP code checks",
      "Responsive landing pages",
      "Subscription pricing and portal links",
    ],
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
  },
  {
    slug: "alinemart-mobile",
    service: "mobile",
    title: "AlineMart Mobile App",
    category: "Mobile · E-commerce",
    url: "https://apps.apple.com/us/app/alinemart/id6809417388",
    screen: "alinemart",
    app: "am",
    color: "#dfd7c5",
    overview:
      "An iOS and Android shopping app that brings AlineMart’s catalog, cart and checkout to mobile customers.",
    challenge:
      "Repeat buyers need quick access to their account and shopping cart without navigating a desktop-sized catalog on a small screen.",
    role: "I built the React Native application, integrated commerce APIs and handled Android and iOS releases.",
    solution:
      "I organized browsing, account and checkout into mobile navigation flows and integrated Apple and Google sign-in alongside push notifications.",
    technical:
      "Authentication and notification permissions behave differently on each platform. I connected both to a shared account flow and managed the platform-specific release settings.",
    outcome:
      "Shoppers can sign in, browse products, manage their account and place an order directly from their phone.",
    features: [
      "Product browsing",
      "Cart and checkout",
      "Google and Apple sign-in",
      "Push notifications",
      "Accounts and API integration",
      "Android and iOS release management",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Expo Router"],
  },
  {
    slug: "everlili-final-wish-mobile",
    service: "mobile",
    title: "EverLili Final Wish Mobile App",
    category: "Mobile · SaaS",
    url: "https://apps.apple.com/us/app/everlili-fw/id6827724317",
    screen: "finalwish",
    app: "fw",
    color: "#cdd4bf",
    overview:
      "A mobile companion that lets existing EverLili members access their digital legacy plans away from a computer.",
    challenge:
      "People often remember a detail when they’re away from their desk. They need a way to return to a plan without starting a separate record.",
    role: "I developed the cross-platform app in React Native and connected it to the existing Supabase account system.",
    solution:
      "I organized the mobile experience around an existing member’s account, giving them access to wishes, important records and planning progress.",
    technical:
      "Mobile sessions need to respect the same account boundaries as the web portal. I used the existing identity system so members can access their own information across devices.",
    outcome:
      "Members can review their plans and pick up where they left off from a phone while the website handles membership management.",
    features: [
      "Existing member sign-in",
      "Personal wishes",
      "Document access",
      "Planning progress",
      "Trusted people",
      "Cross-platform account access",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
  },
  {
    slug: "aline-arch-lab",
    service: "website",
    title: "Aline Arch Lab",
    category: "Architecture · Corporate website",
    url: "https://alinearchlab.com/",
    screen: "arch",
    color: "#d6d8da",
    overview:
      "A project-led website that helps prospective clients explore the studio’s architectural and interior work and enquire about a commission.",
    challenge:
      "A prospective client needs to see the quality of a studio’s work, understand what it offers and know how to start a conversation.",
    role: "I developed the responsive website and built layouts for the project portfolio, service pages and contact paths.",
    solution:
      "I gave photography room to tell the story, paired projects with service information and made starting an enquiry accessible throughout the site.",
    technical:
      "Large architectural images can dominate mobile page weight. The layout has to keep each building in frame on narrow screens while limiting how much image data a phone downloads.",
    outcome:
      "Visitors can assess the studio’s capabilities, explore examples and start a project enquiry on desktop or mobile.",
    features: [
      "Architectural portfolio",
      "Interior design showcases",
      "Service navigation",
      "Project enquiries",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];

export const otherWork = [
  ["Sendz", "https://sendz.co/"],
  ["Auto.ke", "https://auto.ke/"],
  ["AlineMart Women Empower", "https://www.alinemart.com/women-empower"],
  ["The Aline Foundation", "https://thealinefoundation.org/"],
];

export const findProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
