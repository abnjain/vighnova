import type { Faq, FaqGroup } from "@/types";

/**
 * Question-and-answer content written for people and for answer engines.
 * Every answer states what Vighnova Studio actually offers — no guaranteed
 * outcomes, no invented pricing, no fabricated credentials.
 * Answers are plain text so they can be reused verbatim in FAQPage JSON-LD.
 */

const studioFaqs: Faq[] = [
  {
    question: "What does Vighnova Studio do?",
    answer:
      "Vighnova Studio is a creative technology studio based in Indore, India. We work across three disciplines: brand architecture and identity (strategy, naming, visual identity, packaging, brand playbooks), web and product UI/UX (product strategy, user flows, interface design, design systems), and creative technology (custom website development, motion and interactive experiences).",
    link: { label: "Explore all services", href: "/services" },
  },
  {
    question: "Where is Vighnova Studio based, and do you work with international clients?",
    answer:
      "We are based in Indore, Madhya Pradesh, India (22.7196° N, 75.8577° E) and work with founders and teams across India and internationally. Projects run remotely in English, with written briefs, scheduled reviews and async updates that work across time zones.",
    link: { label: "About the studio", href: "/studio" },
  },
  {
    question: "How do projects start?",
    answer:
      "Every project starts with a short written brief through our contact form. We reply to every serious inquiry within 24 hours, schedule a discovery conversation, and confirm scope, milestones and deliverables in a written proposal before work begins.",
    link: { label: "Start a project", href: "/contact" },
  },
  {
    question: "How does an engagement work?",
    answer:
      "We offer two engagement models: a fixed-scope sprint for brand launches, flagship websites and 0-to-1 product MVPs (typically 4–8 weeks), and an embedded design partner retainer for teams that need continuous design and product engineering capacity.",
    link: { label: "See engagement models", href: "/services" },
  },
  {
    question: "What budgets does Vighnova Studio work with?",
    answer:
      "Our inquiry brief asks for an indicative budget band from $3k–$8k, $8k–$15k, $15k–$30k or $30k+. Every project is quoted after discovery: the band is a starting point for the conversation, and the proposal contains a fixed price for the agreed scope.",
    link: { label: "Submit a brief", href: "/contact" },
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes. An NDA is available on request and can be signed before you share sensitive product, commercial or brand information.",
  },
];

const brandingFaqs: Faq[] = [
  {
    question: "What does a branding agency do?",
    answer:
      "A branding agency defines how a business is positioned and recognised: its strategy and verbal narrative, name and identity system, typography and colour, packaging and digital applications, and the guidelines that keep every touchpoint consistent.",
    link: { label: "Brand identity services", href: "/services/brand-identity" },
  },
  {
    question: "What is brand architecture?",
    answer:
      "Brand architecture is the structure that organises a company’s brands, sub-brands and product lines — deciding what sits under a master brand, what stands alone, and how they relate. It keeps a growing portfolio legible to customers and to internal teams.",
    link: { label: "Brand architecture & identity", href: "/services/brand-identity" },
  },
  {
    question: "What is included in a brand identity project?",
    answer:
      "Our brand identity engagements typically include brand strategy and positioning, naming and narrative where needed, a logo system, typography and colour systems, application and packaging design, and a brand playbook covering usage, print specifications and design tokens.",
    link: { label: "Brand identity deliverables", href: "/services/brand-identity" },
  },
  {
    question: "How long does a brand identity project take?",
    answer:
      "Most identity engagements run as a 4–8 week fixed-scope sprint, depending on the number of brand lines, applications and stakeholders involved. The exact milestone calendar is agreed before work starts.",
    link: { label: "How we work", href: "/services#process" },
  },
  {
    question: "Why is brand strategy important before visual design?",
    answer:
      "Visual choices only become coherent once the positioning is decided. Brand strategy defines the audience, the category frame and the promise; the identity system then expresses that promise consistently across packaging, product and web.",
  },
];

const uiuxFaqs: Faq[] = [
  {
    question: "What is the difference between UI and UX?",
    answer:
      "UX (user experience) covers how a product works — research, user flows, information architecture and what each screen should do. UI (user interface) is how it looks and feels — layout, typography, colour, components and states. Strong products need both to agree.",
    link: { label: "Web & product UI/UX", href: "/services/ui-ux-design" },
  },
  {
    question: "What is a design system?",
    answer:
      "A design system is a shared library of reusable components, design tokens (colour, type, spacing) and usage rules that keeps a digital product consistent while speeding up design and engineering. We build token-governed systems in design tools and in code.",
    link: { label: "UI/UX design services", href: "/services/ui-ux-design" },
  },
  {
    question: "Why does a business need UX research?",
    answer:
      "UX research replaces assumptions with evidence: what users actually do, where they drop off and what they need next. In high-stakes flows — such as healthcare intake — it is the difference between a form people abandon and one they complete.",
  },
  {
    question: "How does product design improve user experience?",
    answer:
      "Product design removes friction: clear hierarchy, one obvious next action per screen, plain-language copy and accessible states. On conversion-driven products this shows up directly in completion, adoption and support load.",
  },
  {
    question: "Do you work with existing engineering teams?",
    answer:
      "Yes. We hand off production-ready component specifications, design tokens and interaction notes, and can pair with your engineers during implementation — or build the front end ourselves.",
    link: { label: "UI/UX design services", href: "/services/ui-ux-design" },
  },
];

const webFaqs: Faq[] = [
  {
    question: "What is the difference between website design and development?",
    answer:
      "Website design defines structure, layout, typography and interaction. Development turns that design into working, accessible, fast code. We do both in one team so the build stays faithful to the design intent.",
    link: { label: "Creative technology services", href: "/services/creative-technology" },
  },
  {
    question: "What makes a website SEO-friendly?",
    answer:
      "Crawlable server-rendered HTML, unique titles and descriptions, clean semantic headings, structured data, fast Core Web Vitals, a sitemap, correct canonical URLs and meaningful internal links. We build these in as engineering defaults, not add-ons.",
  },
  {
    question: "Why choose custom website development?",
    answer:
      "A custom build can express a distinctive brand system, stay lightweight, and give you control over performance, accessibility and SEO. Template sites tend to converge on the same layout and limit both design and technical quality.",
  },
  {
    question: "What is creative technology?",
    answer:
      "Creative technology is the overlap of design and engineering — interactive web experiences, motion and kinetic typography, 3D and WebGL moments — built as accessible, performant production interfaces rather than decorative add-ons.",
    link: { label: "Creative tech & motion", href: "/services/creative-technology" },
  },
  {
    question: "What technology stack does Vighnova Studio build with?",
    answer:
      "Most builds use Next.js and React with TypeScript and Tailwind CSS, a headless CMS for editorial content where needed, and standard web platform features. Stack choices follow the project’s requirements rather than the other way round.",
  },
];

const selectingFaqs: Faq[] = [
  {
    question: "How do I choose a branding agency?",
    answer:
      "Look for work relevant to your actual problem (not just a visual style), a clear process and scope, senior people on the project, and a system you can run internally afterwards. Ask how the agency will measure whether the work succeeded.",
  },
  {
    question: "What should I look for in a UI/UX design agency?",
    answer:
      "Evidence of product outcomes, a research-aware process, design-system thinking and production-ready handoff. Ask to see how their designs were built and what happened after launch.",
  },
  {
    question: "How do I evaluate a creative technology studio?",
    answer:
      "Check that they can show both the design and the engineering: live sites, Core Web Vitals, accessibility and how motion behaves on real devices. A studio that ships its own code is accountable for the final result.",
  },
  {
    question: "What should I prepare before starting a design project?",
    answer:
      "Your business goal, the audience, constraints (timeline, budget, technology), any existing brand or product assets, and a short list of references. Our inquiry brief captures a first version of this in one step.",
    link: { label: "Project inquiry form", href: "/contact" },
  },
  {
    question: "Why work with a studio based in Indore, India?",
    answer:
      "Indore offers a senior Indian design and engineering team working in English, combining heritage-driven visual craft with Swiss editorial discipline — at a cost structure that makes senior-led work accessible to startups and mid-market brands worldwide.",
    link: { label: "About Vighnova Studio", href: "/studio" },
  },
];

const contactFaqs: Faq[] = [
  {
    question: "What happens after I submit an inquiry?",
    answer:
      "You see a confirmation immediately and receive a reply within 24 hours with a thoughtful response and a calendar link for a discovery call. Every brief is reviewed personally by the studio.",
    link: { label: "Send a brief", href: "/contact" },
  },
  {
    question: "How much does a professional website cost?",
    answer:
      "It depends on scope: the number of templates, content volume, custom motion and integrations. Our inquiry form uses indicative bands — $3k–$8k, $8k–$15k, $15k–$30k and $30k+ — so we can recommend the right engagement; the proposal after discovery gives a fixed price for the agreed scope.",
  },
  {
    question: "How much does professional branding cost?",
    answer:
      "A fixed-scope identity sprint covering strategy, the identity system and core applications sits in our $8k–$15k band, with packaging or multi-brand systems at higher bands. Exact pricing is quoted after discovery.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. Many clients continue on an embedded design partner retainer for ongoing design and product engineering after the initial launch.",
    link: { label: "Engagement models", href: "/services" },
  },
];

export const faqGroups: FaqGroup[] = [
  {
    id: "studio",
    title: "Working with Vighnova Studio",
    intro: "How the studio works, where it is based, and what an engagement looks like.",
    items: studioFaqs,
  },
  {
    id: "branding",
    title: "Branding and identity",
    intro: "What brand strategy, brand architecture and identity systems actually involve.",
    items: brandingFaqs,
  },
  {
    id: "uiux",
    title: "UI/UX and product design",
    intro: "Plain-language answers to the questions founders ask before a product design engagement.",
    items: uiuxFaqs,
  },
  {
    id: "web",
    title: "Web and creative technology",
    intro: "Design, development, search visibility and the technology behind the build.",
    items: webFaqs,
  },
  {
    id: "selecting",
    title: "Choosing and evaluating a studio",
    intro: "What to look for — and what to prepare — when you brief a branding, UI/UX or creative technology studio.",
    items: selectingFaqs,
  },
  {
    id: "contact",
    title: "Before you inquire",
    intro: "Response times, indicative budgets and what happens after you send a brief.",
    items: contactFaqs,
  },
];

export function getFaqGroup(id: string): FaqGroup | undefined {
  return faqGroups.find((group) => group.id === id);
}

export const servicesPageFaqs: Faq[] = [
  studioFaqs[3],
  brandingFaqs[3],
  uiuxFaqs[4],
  webFaqs[1],
  contactFaqs[3],
];

export const contactPageFaqs: Faq[] = [
  contactFaqs[0],
  studioFaqs[5],
  contactFaqs[1],
  contactFaqs[3],
];

export const studioPageFaqs: Faq[] = [
  studioFaqs[1],
  studioFaqs[2],
  studioFaqs[3],
  selectingFaqs[4],
];

export const brandIdentityFaqs: Faq[] = [
  brandingFaqs[0],
  brandingFaqs[1],
  brandingFaqs[2],
  brandingFaqs[3],
  brandingFaqs[4],
];

export const uiUxFaqs: Faq[] = [
  uiuxFaqs[0],
  uiuxFaqs[1],
  uiuxFaqs[2],
  uiuxFaqs[4],
  webFaqs[1],
];

export const creativeTechnologyFaqs: Faq[] = [
  webFaqs[3], 
  webFaqs[0],
  webFaqs[1],
  webFaqs[2],
  webFaqs[4],
];

export const serviceFaqs: Record<string, Faq[]> = {
  "brand-identity": brandIdentityFaqs,
  "ui-ux-design": uiUxFaqs,
  "creative-technology": creativeTechnologyFaqs,
};
