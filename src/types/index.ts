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
  /** Case-study facts used for at-a-glance details and structured data */
  industry: string;
  serviceSlugs: string[];
  deliverables: string[];
  approach: string[];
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

export interface JournalReference {
  label: string;
  href: string;
  note?: string;
}

export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  date: string;
  /** Materially revised date — equals `date` until the essay is updated. */
  dateModified: string;
  dateDisplay: string;
  authorSlug: string;
  tags: string[];
  /** Related capability page, e.g. "brand-identity" */
  relatedService?: string;
  cover: string;
  coverAlt: string;
  heroImage: string;
  heroImageAlt: string;
  heroCaption: string;
  intro: string;
  sections: JournalSection[];
  references?: JournalReference[];
  isSample: boolean;
}

export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  avatar?: string;
}

export interface Faq {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}

export interface FaqGroup {
  id: string;
  title: string;
  intro?: string;
  items: Faq[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  /** Service slug this definition belongs to */
  service: string;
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
