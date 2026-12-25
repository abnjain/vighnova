import type { EngagementModel, ProcessStep, Service, ServiceCapability } from "@/types";

export const capabilities: ServiceCapability[] = [
  {
    index: "01",
    title: "Brand Architecture & Identity",
    description:
      "Distinctive visual worlds, verbal positioning, and packaging systems engineered for category leadership.",
    tags: [
      "Brand Strategy",
      "Naming & Narrative",
      "Visual Identity",
      "Typography Systems",
      "Flexible & FMCG Packaging",
      "Brand Playbooks",
    ],
  },
  {
    index: "02",
    title: "Web & Product UI/UX",
    description:
      "High-converting flagship websites, SaaS platforms, and mobile apps designed for speed and clarity.",
    tags: [
      "Website Design",
      "SaaS & Mobile Apps",
      "Design Systems",
      "Interactive Prototypes",
      "Conversion Audits",
      "Responsive React & Webflow",
    ],
  },
  {
    index: "03",
    title: "Creative Tech & Motion",
    description:
      "Sculptural 3D visuals, kinetic typography, and AI-accelerated workflows that command attention.",
    tags: [
      "Art Direction",
      "3D Product & Hero Visuals",
      "Interactive Micro-Motion",
      "Launch Film Graphics",
      "AI-Assisted Workflows",
      "Brand Tooling",
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery & Audit",
    description: "Stakeholder alignment, category audit, and conversion bottleneck mapping.",
  },
  {
    index: "02",
    title: "System & Direction",
    description: "Visual architecture, typographic hierarchy, and interactive wireframes.",
  },
  {
    index: "03",
    title: "Craft & Build",
    description: "High-fidelity UI, 3D/motion direction, and production-ready code.",
  },
  {
    index: "04",
    title: "Launch & Scale",
    description: "QA polish, design token handoff, and post-launch optimization.",
  },
];

export const engagementModels: EngagementModel[] = [
  {
    eyebrow: "4–8 Weeks",
    title: "Fixed-Scope Sprint",
    description:
      "Built for brand launches, flagship websites, and 0-to-1 product MVPs with clear milestones and fixed deliverables.",
    cta: "Start a Project →",
    variant: "light",
  },
  {
    eyebrow: "Monthly Retainer",
    title: "Embedded Design Partner",
    description:
      "Dedicated monthly design and product engineering capacity for fast-moving teams shipping continuously.",
    cta: "Start a Project →",
    variant: "dark",
  },
];

export const services: Service[] = [
  {
    slug: "brand-identity",
    name: "Brand Identity",
    seoTitle: "Brand Identity Design Studio in India — Strategy, Naming & Visual Systems",
    seoDescription:
      "Brand identity design from Vighnova Studio, Indore — brand strategy, naming, logo systems, typography, packaging and brand playbooks for category-defining Indian and global brands.",
    index: "01",
    headline: "Brand Architecture & Identity",
    summary:
      "Distinctive visual worlds, verbal positioning, and packaging systems engineered for category leadership. We build brand systems that hold together across print, packaging and product.",
    capabilities: [
      "Brand strategy & category positioning",
      "Naming, narrative and verbal identity",
      "Logo systems and visual identity",
      "Typography and colour systems",
      "Flexible, FMCG and retail packaging",
      "Brand guidelines and design tokens",
    ],
    deliverables: [
      "Brand strategy document",
      "Identity system & logo suite",
      "Typography and colour tokens",
      "Packaging & print specifications",
      "Brand playbook",
    ],
    process: [
      "Discovery & category audit",
      "Positioning & narrative",
      "Visual direction & identity system",
      "Applications, packaging & playbook",
    ],
    engagement: "Typical fixed-scope sprint: 4–8 weeks.",
    related: ["gurujis-sunpreet", "unmutex"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    seoTitle: "UI/UX Design Agency in India — Product Design, Design Systems & Prototypes",
    seoDescription:
      "UI/UX design services from Vighnova Studio, Indore — product strategy, UX research, user flows, interface design, design systems and interactive prototypes for web and mobile products.",
    index: "02",
    headline: "Web & Product UI/UX",
    summary:
      "High-converting flagship websites, SaaS platforms, and mobile apps designed for speed and clarity. Every interface is built on a token-governed design system, not a template.",
    capabilities: [
      "Product strategy & UX research",
      "User flows, wireframes and information architecture",
      "Interface design for web, SaaS and mobile",
      "Design systems and component libraries",
      "Interactive prototyping and usability testing",
      "Conversion audits",
    ],
    deliverables: [
      "UX audit & product strategy",
      "User flows and wireframes",
      "High-fidelity UI designs",
      "Design system & component library",
      "Clickable prototypes",
    ],
    process: [
      "Discovery & conversion audit",
      "Flows, wireframes & system direction",
      "High-fidelity UI & prototype",
      "Design tokens, handoff & QA",
    ],
    engagement: "Fixed-scope sprint (4–8 weeks) or embedded monthly partnership.",
    related: ["curezy", "urban-chauffeur"],
  },
  {
    slug: "creative-technology",
    name: "Creative Technology",
    seoTitle: "Creative Technology Studio — Custom Web Experiences, Motion & Front-End Engineering",
    seoDescription:
      "Creative technology services from Vighnova Studio — custom website development, interactive experiences, WebGL and motion design, and production-grade Next.js engineering.",
    index: "03",
    headline: "Creative Tech & Motion",
    summary:
      "Sculptural 3D visuals, kinetic typography, and AI-accelerated workflows that command attention — shipped as fast, accessible, production-ready web experiences.",
    capabilities: [
      "Custom website design and development",
      "Next.js, React and headless CMS builds",
      "WebGL and interactive experiences",
      "Motion design and kinetic typography",
      "Content systems and technical SEO foundations",
      "Performance engineering and analytics",
    ],
    deliverables: [
      "Production Next.js codebase",
      "Component library and design tokens",
      "Motion and interaction specification",
      "SEO, analytics and performance setup",
      "Handover documentation and training",
    ],
    process: [
      "Technical discovery & architecture",
      "Interaction and motion direction",
      "Build, integrate and test",
      "Launch, measure and optimize",
    ],
    engagement: "Fixed-scope sprint or monthly retainer for continuous releases.",
    related: ["unmutex", "curezy"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
