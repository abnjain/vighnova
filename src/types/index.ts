export type ProjectCategory =
  | "Brand Identity"
  | "UI/UX Product"
  | "Web & Motion"
  | "Packaging";

export interface CaseStudyMeta {
  label: string;
  value: string;
  accent?: boolean;
}

export interface CaseStudySection {
  index: string;
  anchor: string;
  title: string;
  body: string;
}

export interface CaseStudyVisual {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudyBento {
  showcase: {
    eyebrow: string;
    title: string;
    body: string;
    pills: string[];
    image: CaseStudyVisual;
  };
  system: {
    label: string;
    swatches: { name: string; hex: string; dark?: boolean }[];
    note: string;
  };
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  categories: ProjectCategory[];
  tags: string[];
  /** Card layout weight in the editorial work grid */
  cardSpan: "wide" | "tall";
  cardStyle: "frame" | "arch";
  image: string;
  imageAlt: string;
  summary: string;
  headline: string;
  meta: CaseStudyMeta[];
  heroVisual: CaseStudyVisual;
  intro: string;
  narrative: {
    challenge: string;
    quote: string;
    sections: CaseStudySection[];
  };
  bento: CaseStudyBento;
  isSample: boolean;
}

export interface ServiceCapability {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface EngagementModel {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  variant: "light" | "dark";
}

export interface Service {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  index: string;
  headline: string;
  summary: string;
  capabilities: string[];
  deliverables: string[];
  process: string[];
  engagement: string;
  related: string[];
}

export interface JournalSection {
  index: string;
  heading: string;
  body: string[];
  quote?: { text: string; attribution: string };
}

export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  date: string;
  dateDisplay: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  cover: string;
  coverAlt: string;
  heroImage: string;
  heroImageAlt: string;
  heroCaption: string;
  intro: string;
  sections: JournalSection[];
  isSample: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  index: string;
  client: string;
  category: string;
  metric: string;
  quote: string;
  shortQuote: string;
  author: string;
  role: string;
  duration: string;
  thumbnail: string;
  thumbnailAlt: string;
  featuredImage: string;
  featuredImageAlt: string;
  caseStudySlug: string;
}
