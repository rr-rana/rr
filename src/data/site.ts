export const profile = {
  name: "Masud Rana",
  title: "Full-Stack Software Engineer",
  location: "Dhaka, Bangladesh",
  email: "ranarr.dev@gmail.com",
  github: "https://github.com/rr-rana",
  linkedin: "https://www.linkedin.com/in/rana-rr/",
  whatsapp: "https://wa.me/8801996722640",
  upwork: process.env.NEXT_PUBLIC_UPWORK_URL || "",
  meeting: process.env.NEXT_PUBLIC_MEETING_URL || "",
  resume: "/masud-rana-resume.pdf",
  portrait: "/masud.webp",
  headshot: "/headshot.webp",
  available: true,
  description:
    "Full-stack software engineer in Dhaka, Bangladesh. I build SaaS platforms, e-commerce stores, websites and mobile apps for businesses around the world.",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ranarr.vercel.app";
export const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Services", "/services"],
  ["Pricing", "/#pricing"],
  ["Experience", "/#experience"],
  ["Contact", "/contact"],
];

export const roles: {
  company: string;
  title: string;
  detail: string;
  dates?: string;
  current?: boolean;
}[] = [
  {
    company: "Aline Global LTD",
    title: "Junior Software Engineer",
    current: true,
    detail:
      "Build and maintain web and mobile products, including AlineMart. My work covers APIs, databases, performance and production releases.",
  },
  {
    company: "Propadya LLC",
    title: "Frontend Web Developer",
    detail:
      "Built responsive websites and application interfaces, translating designs into reusable components and connecting them to backend APIs.",
  },
  {
    company: "SomoyPay",
    title: "Junior Frontend Developer",
    detail:
      "Developed frontend features, adapted screens for smaller devices and maintained the application as requirements changed.",
  },
  {
    company: "Nifty IT Solution",
    title: "Frontend Developer Intern",
    detail:
      "Built responsive interfaces for a booking management system and connected them to backend APIs.",
  },
  {
    company: "Independent",
    title: "Freelance Software Engineer",
    detail:
      "Work directly with international clients on SaaS products, custom Shopify stores and mobile apps, including support after launch.",
  },
];

export const services = {
  saas: {
    title: "SaaS Development",
    description:
      "I help founders launch a first release and grow it into a subscription product. I build the customer experience from sign-up to renewal, including team accounts, dashboards and recurring billing.",
    action: "Plan a SaaS product",
  },
  crm: {
    title: "Custom CRM Development",
    description:
      "Give your sales team one place to track leads, conversations and deals. I build a CRM around your sales process so everyone can see who owns each lead and when to follow up.",
    action: "Discuss a CRM",
  },
  software: {
    title: "Custom Business Software",
    description:
      "I turn spreadsheet-heavy processes into software your team can use every day. That could mean tracking inventory across locations, routing approvals or managing bookings and invoices in one place.",
    action: "Discuss your workflow",
  },
  ai: {
    title: "AI Integration",
    description:
      "I add AI features to the software your team already uses. A support assistant can draft replies from your help center, and your CRM can summarize calls and suggest follow-ups for your team to review.",
    action: "Discuss AI integration",
  },
  webApp: {
    title: "Full-Stack Web Applications",
    description:
      "I build customer portals and web apps where people can manage accounts, submit requests and track progress. I handle the interface, APIs and database.",
    action: "Discuss a web app",
  },
  integrations: {
    title: "API & Third-Party Integrations",
    description:
      "Connect your product to payment providers, sign-in services, messaging tools and analytics so information moves between systems reliably.",
    action: "Connect your tools",
  },
  ecommerce: {
    title: "E-commerce Development",
    description:
      "Help customers find and buy the right product. I build custom stores and Shopify themes with search, delivery rules and payments.",
    action: "Plan a store",
  },
  mobile: {
    title: "Mobile App Development",
    description:
      "Bring your service to iOS and Android with React Native and Expo. I handle the app, API connections and store releases.",
    action: "Discuss an app",
  },
  website: {
    title: "Custom Website Development",
    description:
      "Give visitors a clear path from discovering your business to making an enquiry. I build fast, responsive sites around your content and customers.",
    action: "Plan a website",
  },
  support: {
    title: "Maintenance & Support",
    description:
      "Keep an existing product running smoothly with bug fixes, performance work, updates and new features as your business changes.",
    action: "Arrange support",
  },
};

export type ServiceKey = keyof typeof services;

export const processSteps = [
  [
    "Discovery",
    "We talk through your audience, the problem they face and how you’ll know the project is working.",
  ],
  [
    "Planning",
    "I map out the scope, technical approach, milestones and timeline so we can agree on priorities.",
  ],
  [
    "Design",
    "We review the key screens and customer journeys before committing to the details.",
  ],
  [
    "Development",
    "I build in stages and share working previews so you can try features and give feedback early.",
  ],
  [
    "Testing",
    "I check the critical flows, error states, performance and layout across devices.",
  ],
  [
    "Launch & support",
    "I deploy the product, walk you through it and stay available for fixes and improvements.",
  ],
];

export const benefits = [
  [
    "Direct communication",
    "You work with the engineer writing the code. I share progress regularly and explain trade-offs in plain English.",
  ],
  [
    "One point of contact",
    "I take responsibility for the whole product, from how a screen feels on a phone to how your data is stored.",
  ],
  [
    "Room to grow",
    "I build maintainable components and APIs around your business rules so new features fit into the existing system.",
  ],
  [
    "Support after launch",
    "When real customers start using your product, I can help you resolve issues, act on feedback and plan the next release.",
  ],
];

export const faqs = [
  [
    "What types of projects do you work on?",
    "I focus on SaaS platforms, custom CRMs and business software for tasks like booking, reporting and order management. I also build web and mobile apps, e-commerce stores and websites.",
  ],
  [
    "Do you work with international clients?",
    "Yes. I’m based in Dhaka and have worked with clients abroad, including US businesses. We can agree on overlapping hours for calls and keep decisions in writing.",
  ],
  [
    "How much does a project cost?",
    "The main cost drivers are the number of workflows, platforms and integrations. Send me your priorities and budget range. I’ll suggest a scope and provide an estimate before work starts.",
  ],
  [
    "How long does development take?",
    "A focused website usually takes less time than a product with accounts, payments and mobile releases. Once we define the first release, I’ll outline milestones and flag anything that could affect your deadline.",
  ],
  [
    "Can you work on an existing project?",
    "Yes. I start by reviewing how the product works, how it’s deployed and where users run into trouble. Then we can prioritize fixes and new features.",
  ],
  [
    "Do you provide ongoing maintenance?",
    "Yes. I can help with bug fixes, dependency updates, performance and new features. We’ll agree on support coverage and priorities before launch.",
  ],
  [
    "Can you develop both websites and mobile applications?",
    "Yes. I build web products with React and Next.js and mobile apps with React Native and Expo. Where it makes sense, both can share the same backend and customer accounts.",
  ],
  [
    "How do we communicate during development?",
    "We choose a channel and update schedule at the start. I share working previews, summarize what changed and call out decisions that need your input.",
  ],
  [
    "Are you available for long-term collaboration?",
    "Yes. I’m open to ongoing client work, agency partnerships and remote engineering roles. Tell me about your team, hours and the responsibilities you have in mind.",
  ],
  [
    "How can we get started?",
    "Send a short description of your idea, who it’s for and any deadline or budget you have in mind. I’ll follow up with questions and a suggested next step.",
  ],
];

export const testimonials: {
  name: string;
  photo: string;
  company: string;
  country: string;
  review: string;
  rating: number;
  verification: string;
}[] = [];
