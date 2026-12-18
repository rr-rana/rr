import { services } from "./site";

export const projectTypes = [
  ...Object.values(services).map(({ title }) => title),
  "Remote opportunity",
  "Other",
];
export const budgets = [
  "Under $500",
  "$500 – $1,000",
  "$1,000 – $3,000",
  "$3,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Let’s discuss",
];
export const timelines = [
  "As soon as possible",
  "Within a month",
  "1–3 months",
  "3–6 months",
  "More than 6 months",
  "Ongoing",
  "Flexible",
];
export const fields = [
  "name",
  "email",
  "company",
  "type",
  "budget",
  "timeline",
  "description",
] as const;
export type Enquiry = Record<(typeof fields)[number], string>;

export const readEnquiry = (input: Record<string, unknown>) => {
  const data = {} as Enquiry;
  for (const field of fields) {
    const value = input[field];
    data[field] = typeof value === "string" ? value.trim() : "";
  }
  return data;
};

export const validate = (data: Enquiry) => {
  if (
    !data.name ||
    data.name.length > 100 ||
    data.company.length > 150 ||
    /[\r\n]/.test(data.name + data.company)
  )
    return "Check your name and company details.";
  if (
    data.email.length > 254 ||
    !/^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/.test(data.email)
  )
    return "Enter a valid email address.";
  if (
    !projectTypes.includes(data.type) ||
    !budgets.includes(data.budget) ||
    !timelines.includes(data.timeline)
  )
    return "Choose a project type, budget and timeline.";
  if (data.description.length < 10 || data.description.length > 4000)
    return "Describe your project in 10 to 4,000 characters.";
};

export const enquiryText = (e: Enquiry) =>
  [
    "Name: " + e.name,
    "Email: " + e.email,
    "Company: " + (e.company || "—"),
    "Project: " + e.type,
    "Budget: " + e.budget,
    "Timeline: " + e.timeline,
    "",
    e.description,
  ].join("\n");
