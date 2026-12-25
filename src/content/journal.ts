import type { JournalPost } from "@/types";

/**
 * SAMPLE JOURNAL CONTENT
 * ----------------------
 * Essays follow the Vighnova Studio editorial voice for demonstration.
 * Replace with published studio essays before launch.
 */
export const journalPosts: JournalPost[] = [
  {
    slug: "why-modern-indian-brands-need-architectural-restraint",
    title: "Why Modern Indian Brands Need Architectural Restraint",
    excerpt:
      "Moving past decorative clichés toward timeless grid discipline, heritage geometry, and unmistakable category authority.",
    category: "Brand Systems",
    readMinutes: 6,
    date: "2026-12-14",
    dateDisplay: "December 14, 2026",
    dateModified: "2026-12-14",
    tags: ["Brand systems", "Indian design", "Architectural restraint", "Grid discipline", "Brand strategy"],
    relatedService: "brand-identity",
    authorSlug: "divya-sharma",
    cover: "/images/journal/article-architecture.jpg",
    coverAlt:
      "Architectural packaging and editorial stationery arranged on carved sandstone beside a vermilion card",
    heroImage: "/images/blog/hero-packaging.jpg",
    heroImageAlt:
      "Tactile brand stationery and boxes with black ribbon and a vermilion notebook arranged on carved sandstone",
    heroCaption: "Fig ०१ — Tactile brand systems & carved sandstone proportions",
    intro:
      "For decades, “Indian design” in global software and consumer branding was reduced to surface-level ornament—saturated gradients, crowded mandalas, and nostalgic typography bolted onto otherwise generic templates. The result felt neither truly rooted nor genuinely modern.",
    sections: [
      {
        index: "01",
        heading: "The Ornament Trap",
        body: [
          "When a brand relies on heavy decoration to signal heritage, it unintentionally communicates fragility. True craft traditions—from Maheshwari handloom borders to Malwa sandstone stepwells—never treated geometry as wallpaper. Every line carried structural proportion, rhythm, and negative space.",
        ],
        quote: {
          text: "“Heritage is not a sticker you place on top of a Swiss grid. It is the proportion of the grid itself.”",
          attribution: "— Vighnova Studio manifesto, Indore",
        },
      },
      {
        index: "02",
        heading: "Grid as Architecture",
        body: [
          "In our studio practice, we pair disciplined twelve-column editorial grids with quiet, deliberate cultural anchors: a single 5-cusp mehrab arch framing a product showcase, a 14-pixel Chanderi border marking a chapter break, or a solitary vermilion kolam dot guiding the eye.",
          "Because the surrounding Matte Bone canvas remains open and breathable, each architectural detail carries weight. Nothing competes for attention; everything feels intentional.",
        ],
      },
      {
        index: "03",
        heading: "Restraint Scales Globally",
        body: [
          "Whether a founder is launching a healthcare platform in Bengaluru or a mobility concierge in London, architectural restraint travels effortlessly. It earns immediate trust in enterprise boardrooms while retaining a soul that no generic template can imitate.",
        ],
      },
    ],
    references: [
      {
        label: "Indian Culture portal — Ministry of Culture, Government of India",
        href: "https://indianculture.gov.in/",
        note: "Further reading on Indian architectural and craft traditions.",
      },
      {
        label: "Archaeological Survey of India",
        href: "https://asi.nic.in/",
        note: "Reference for protected monuments and heritage structures.",
      },
    ],
    isSample: true,
  },
  {
    slug: "designing-calm-into-high-stakes-healthcare-flows",
    title: "Designing Calm Into High-Stakes Healthcare Flows",
    excerpt:
      "Lessons from rebuilding Curezy’s patient triage — why typography hierarchy and zero-clutter interfaces build clinical trust.",
    category: "Product UI/UX",
    readMinutes: 8,
    date: "2026-11-08",
    dateDisplay: "November 8, 2026",
    dateModified: "2026-11-08",
    tags: ["Healthcare UX", "Progressive disclosure", "Typography hierarchy", "Product design"],
    relatedService: "ui-ux-design",
    authorSlug: "arjun-rao",
    cover: "/images/journal/article-healthcare.jpg",
    coverAlt: "Dark-mode healthcare interface floating above stepped black stone geometry",
    heroImage: "/images/journal/article-healthcare.jpg",
    heroImageAlt: "Dark-mode healthcare interface floating above stepped black stone geometry",
    heroCaption: "Fig ०१ — Calm, card-based diagnostic dialogue",
    intro:
      "Healthcare interfaces carry a burden most products never face: the person on the other side may be anxious, in pain, or reading on a phone at 2am. Calm is not a visual preference in this context — it is a functional requirement.",
    sections: [
      {
        index: "01",
        heading: "One Decision Per Screen",
        body: [
          "Multi-page clinical forms force patients to hold too much context in their head. We replaced them with a progressive, card-based dialogue: each card asks for one thing, confirms it in plain language, and makes the next step unmistakable.",
        ],
        quote: {
          text: "“When every screen has one clear next action, anxiety drops and completion rises.”",
          attribution: "— Vighnova Studio, healthcare practice notes",
        },
      },
      {
        index: "02",
        heading: "Typography That Says “You’re Safe”",
        body: [
          "We paired a tight display scale for clinical headings with generous 1.5 line-height body copy and a single vermilion accent reserved for actions. Status is carried by a muted sage dot, never by alarm colours.",
          "Every vital and lab summary sits on a calm, high-contrast card with plain-language interpretation beneath the number.",
        ],
      },
      {
        index: "03",
        heading: "Designing for Both Sides of the Desk",
        body: [
          "Patients and clinicians share one token architecture. Patients see supportive, plain-language cards; clinicians see the same data structured for a fast, single-glance review. One system, two calm surfaces.",
        ],
      },
    ],
    references: [
      {
        label: "Nielsen Norman Group — Progressive Disclosure",
        href: "https://www.nngroup.com/articles/progressive-disclosure/",
        note: "Background on staging complex tasks across steps.",
      },
      {
        label: "W3C — Web Content Accessibility Guidelines (WCAG) 2.2",
        href: "https://www.w3.org/TR/WCAG22/",
        note: "Contrast and readability criteria referenced in the design review.",
      },
    ],
    isSample: true,
  },
  {
    slug: "kinetic-typography-and-the-art-of-sub-second-motion",
    title: "Kinetic Typography & The Art of Sub-Second Motion",
    excerpt:
      "How deliberate easing curves and GPU-composited transitions turn static brand systems into memorable digital experiences.",
    category: "Creative Tech",
    readMinutes: 5,
    date: "2026-10-21",
    dateDisplay: "October 21, 2026",
    dateModified: "2026-10-21",
    tags: ["Motion design", "Kinetic typography", "Core Web Vitals", "Accessibility"],
    relatedService: "creative-technology",
    authorSlug: "meera-nair",
    cover: "/images/journal/article-motion.jpg",
    coverAlt: "Sculptural matte obsidian glass kinetic form lit in vermilion",
    heroImage: "/images/journal/article-motion.jpg",
    heroImageAlt: "Sculptural matte obsidian glass kinetic form lit in vermilion",
    heroCaption: "Fig ०१ — Form, light and restrained kinetic motion",
    intro:
      "Motion is the difference between reading a brand and feeling it. The discipline is knowing how little of it you need — and making every millisecond count.",
    sections: [
      {
        index: "01",
        heading: "Easing Is the Personality",
        body: [
          "A single easing curve, cubic-bezier(0.2, 0, 0, 1), does most of the work across our interfaces. It starts quickly and settles softly — crisp, architectural, never bouncy.",
        ],
        quote: {
          text: "“If a viewer notices the animation before the message, the animation is too loud.”",
          attribution: "— Vighnova Studio motion principles",
        },
      },
      {
        index: "02",
        heading: "Animate Only What the GPU Owns",
        body: [
          "We animate opacity and transform, never layout properties. Reveals are short (280ms), state changes are 150ms, and nothing blocks access to content.",
          "Kinetic typography is reserved for hero moments: a wordmark settling into place, a display line shifting a few percent, a single vermilion dot guiding the eye.",
        ],
      },
      {
        index: "03",
        heading: "Respect the Viewer",
        body: [
          "Every motion treatment is disabled under prefers-reduced-motion. Delight that ignores accessibility is decoration, not design.",
        ],
      },
    ],
    references: [
      {
        label: "web.dev — Interaction to Next Paint (INP)",
        href: "https://web.dev/articles/inp",
        note: "How interaction responsiveness is measured.",
      },
      {
        label: "W3C WCAG 2.2 — Animation from Interactions",
        href: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html",
        note: "Accessibility guidance for motion.",
      },
      {
        label: "MDN — prefers-reduced-motion",
        href: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion",
        note: "Detecting the user’s motion preference.",
      },
    ],
    isSample: true,
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return journalPosts.find((post) => post.slug === slug);
}

export function getNextPost(slug: string): JournalPost {
  const index = journalPosts.findIndex((post) => post.slug === slug);
  return journalPosts[(index + 1) % journalPosts.length];
}
