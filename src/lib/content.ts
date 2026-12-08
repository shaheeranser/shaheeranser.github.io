const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const profile = {
  name: "Muhammad Shaheer",
  handle: "shaheeranser",
  host: "shaheeranser.me",
  site: "https://shaheeranser.me",
  role: "Software Engineer",
  positioning: "Software Engineer · Backend & Infrastructure",
  location: "Lahore, Pakistan",
  timezone: "UTC+05:00",
  email: "hello@shaheeranser.me",
  phone: "+92 328 5440010",
  phoneHref: "+923285440010",
  github: "https://github.com/shaheeranser",
  linkedin: "https://linkedin.com/in/shaheeranser",
  medium: "https://medium.com/@shaheer.anser",
  resume: `${basePath}/resume.pdf`,
  availability: "Open to full-time roles and scoped contract work",
} as const;

export const navSections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Capabilities" },
  { id: "contact", label: "Contact" },
] as const;

export type Role = {
  company: string;
  title: string;
  location: string;
  date: string;
  level: "active" | "log";
  bullets: string[];
  evidence?: { label: string; href: string };
};

export const roles: Role[] = [
  {
    company: "Inspirit360",
    title: "Software Engineer",
    location: "Finland · Remote",
    date: "Jan 2026 — present",
    level: "active",
    bullets: [
      "Founding engineer on an invoicing platform for European SMEs; took it from an empty repository to a deployed service.",
      "Responsible for data models, API development, and the deployment workflow.",
    ],
  },
  {
    company: "Alpha Network",
    title: "Machine Learning Intern",
    location: "Remote",
    date: "Aug 2025",
    level: "log",
    bullets: [
      "Fine-tuned DistilBERT and FlanT5 to build an AI customer-support chatbot for intent classification and response generation.",
      "Expanded the training data with synthetic examples for intents with few support logs.",
    ],
    evidence: { label: "Support chatbot source", href: "https://github.com/shaheeranser/AI-Customer-Support-Chatbot" },
  },
  {
    company: "Lookvisa",
    title: "Backend Developer",
    location: "Commercial engagement",
    date: "Nov 2024 – Feb 2025",
    level: "log",
    bullets: [
      "Designed core API contracts and data models for a visa investment platform.",
    ],
  },
];

export const engineeringExamples = [
  {
    name: "Relaybox",
    description: "Self-hosted webhook delivery with signed requests, exponential backoff, and a record of each delivery attempt.",
    href: "https://github.com/shaheeranser/relaybox",
    status: "Open-source project",
  },
  {
    name: "Kubernetes CI/CD pipeline",
    description: "A GitHub Actions demo that creates per-PR staging namespaces in Azure Kubernetes Service, runs smoke tests, and tears them down.",
    href: "https://github.com/shaheeranser/github-actions-demo",
    status: "Infrastructure demo",
  },
];

export const contributions = [
  {
    name: "GenOffice",
    description: "Fixed pointer hit-testing and editor placement for rotated tables in slides. Added regression tests.",
    href: "https://github.com/genspark-ai/genoffice/pull/171",
    status: "Merged PR",
  },
  {
    name: "Hijri API",
    description: "Fixed the boundary between confirmed and predicted calendar months.",
    href: "https://github.com/pakistan-hijri/hijri-api/pull/24",
    status: "Merged PR",
  },
  {
    name: "pdf-inspector",
    description: "Proposed changes to avoid quadratic work during chart detection and layout analysis.",
    href: "https://github.com/firecrawl/pdf-inspector/pull/613",
    status: "Proposed PR",
  },
];

export const capabilities = [
  {
    label: "Backend and data",
    note: "API design, data modeling, and integrations that need reliable delivery and retry behavior.",
    example: { label: "Relaybox webhook delivery", href: "https://github.com/shaheeranser/relaybox" },
  },
  {
    label: "Deployment and CI/CD",
    note: "Containerized services, pipeline automation, and staging environments that can be recreated for each change.",
    example: { label: "Kubernetes staging pipeline", href: "https://github.com/shaheeranser/github-actions-demo" },
  },
  {
    label: "Applied AI",
    note: "Integrating models into existing workflows, including local inference for incident explanations and browser-based detection.",
    example: { label: "Watcher crash analysis", href: "/projects/watcher/" },
  },
];

export const watcherTalk = {
  title: "Watcher: Self-Hosted Crash Explanations",
  date: "2026-10-24",
  label: "October 24, 2026",
  event: "AI Tinkerers Lahore",
  href: "https://lahore.aitinkerers.org/p/ai-tinkerers-lahore-october-24-2026",
};

export const education = [
  {
    degree: "BSc Computer Systems",
    school: "Riphah International University",
    date: "2024 — 2026",
    detail:
      "Graduated in 2026. CGPA 3.71/4.0. Exchange semester at Multimedia University (MMU), Cyberjaya, Malaysia (Apr–Jul 2026).",
  },
  {
    degree: "Associate Degree, Computer Science",
    school: "Riphah International University",
    date: "2022 — 2024",
    detail: "CGPA 3.98/4.0.",
  },
];

export const certifications = [
  { name: "OCI AI Infrastructure Associate", issuer: "Oracle University", date: "2025" },
  { name: "Google AI Essentials", issuer: "Coursera", date: "Aug 2025" },
  {
    name: "AI for Brain-Controlled Applications",
    issuer: "NRG",
    date: "Jul 2025",
  },
];

export const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}`, external: false },
  { label: "GitHub", value: "github.com/shaheeranser", href: profile.github, external: true },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/shaheeranser",
    href: profile.linkedin,
    external: true,
  },
  { label: "Medium", value: "medium.com/@shaheer.anser", href: profile.medium, external: true },
];
