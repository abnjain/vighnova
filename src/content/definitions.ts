import type { GlossaryTerm } from "@/types";

/**
 * Concise definitions of the concepts Vighnova Studio works with.
 * Rendered as <dl>/<dfn> blocks on capability pages and in the FAQ glossary,
 * and exposed as schema.org DefinedTerm entries.
 */
export const definitions: GlossaryTerm[] = [
  {
    term: "Brand strategy",
    definition:
      "The decisions that position a business: who it serves, the category it competes in, the promise it makes and the proof behind it. Strategy gives visual and verbal identity a fixed reference point.",
    service: "brand-identity",
  },
  {
    term: "Brand identity",
    definition:
      "The recognisable system a business presents to the world — name, logo system, typography, colour, imagery and voice — governed by guidelines so every touchpoint stays consistent.",
    service: "brand-identity",
  },
  {
    term: "Brand architecture",
    definition:
      "The structure that organises a company’s brands, sub-brands and product lines: what sits under a master brand, what stands alone, and how they relate to each other.",
    service: "brand-identity",
  },
  {
    term: "UX research",
    definition:
      "Structured inquiry into how people actually use a product — interviews, task analysis and flow review — used to replace assumptions with evidence before design decisions are made.",
    service: "ui-ux-design",
  },
  {
    term: "User interface (UI) design",
    definition:
      "The visual and interactive layer of a digital product: layout, typography, colour, components, states and interaction patterns that carry the user experience.",
    service: "ui-ux-design",
  },
  {
    term: "Design system",
    definition:
      "A shared library of reusable components, design tokens (colour, type, spacing) and usage rules that keeps a digital product consistent and speeds up design and engineering.",
    service: "ui-ux-design",
  },
  {
    term: "Conversion-focused design",
    definition:
      "Design decisions made against a measurable action — completing an intake, booking a ride, publishing an issue — by removing friction, clarifying hierarchy and making the next step obvious.",
    service: "ui-ux-design",
  },
  {
    term: "Creative technology",
    definition:
      "The overlap of design and engineering: interactive web experiences, motion and kinetic typography, 3D and WebGL moments, built as accessible, performant production interfaces.",
    service: "creative-technology",
  },
  {
    term: "Core Web Vitals",
    definition:
      "Google’s user-experience metrics for the web — Largest Contentful Paint (loading), Interaction to Next Paint (responsiveness) and Cumulative Layout Shift (visual stability).",
    service: "creative-technology",
  },
  {
    term: "Structured data",
    definition:
      "Machine-readable JSON-LD (schema.org vocabulary) embedded in a page that describes the business, services, articles and relationships shown on that page, helping search and answer engines interpret content accurately.",
    service: "creative-technology",
  },
];

export function getDefinitionsForService(serviceSlug: string): GlossaryTerm[] {
  return definitions.filter((item) => item.service === serviceSlug);
}
