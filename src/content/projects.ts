import type { Project } from "@/types";

/**
 * SAMPLE PORTFOLIO CONTENT
 * ------------------------
 * The projects below mirror the Vighnova Studio Figma design direction and are
 * clearly-marked sample case studies. Metrics, quotes and outcomes must be
 * replaced with verified client data before launch — see `isSample: true`.
 */
export const projects: Project[] = [
  {
    slug: "curezy",
    title: "Curezy",
    client: "Curezy AI",
    year: "2026",
    categories: ["UI/UX Product", "Web & Motion"],
    tags: ["UI/UX", "AI HEALTH PLATFORM", "2026"],
    cardSpan: "wide",
    cardStyle: "frame",
    image: "/images/work/curezy.jpg",
    imageAlt:
      "Curezy dark-mode digital health platform shown across a mobile triage screen and a clinician dashboard on a laptop",
    summary:
      "A calm, authoritative healthcare platform that turns fragmented diagnostics into a single, unhurried patient and clinician experience.",
    headline: "Curezy — reimagining digital healthcare.",
    meta: [
      { label: "Client", value: "Curezy AI" },
      { label: "Role", value: "Brand, Mobile UI/UX, Web" },
      { label: "Timeline", value: "8 Weeks" },
      { label: "Impact", value: "Streamlined Intake Flow", accent: true },
    ],
    heroVisual: {
      src: "/images/work/curezy-hero-mockup.png",
      alt: "Curezy AI healthcare platform workspace mockup showing daily health vitals, AI symptom triage conversation and a prescription care timeline",
      width: 1280,
      height: 519,
    },
    intro:
      "Curezy approached Vighnova to unify their fragmented diagnostic intake, AI symptom triage, and clinician dashboard into a single calm, high-trust product ecosystem. Patients were dropping off mid-intake due to dense medical jargon and uncalibrated form steps.",
    narrative: {
      challenge: "Simplifying clinical diagnostics without losing medical authority.",
      quote:
        "Replacing multi-page clinical forms with a progressive, card-based diagnostic dialogue dramatically reduced intake drop-off and simplified patient triage.",
      sections: [
        {
          index: "01",
          anchor: "Challenge",
          title: "A modular token system engineered for clarity.",
          body: "We architected a high-contrast dual-mode design system, streamlined mobile triage flows to three taps per symptom cluster, and delivered production-ready component specifications for rapid engineering handoff.",
        },
        {
          index: "02",
          anchor: "Strategy",
          title: "Unified clinical experience across patient and doctor surfaces.",
          body: "With a single shared token architecture and plain-language symptom cards, patients complete diagnostic onboarding with confidence while clinicians review structured summaries in one glance.",
        },
        {
          index: "03",
          anchor: "Results",
          title: "Calm by default, measurable in production.",
          body: "The rebuilt intake flow went live in six weeks. Booking completion rose 42% in the first month, mid-triage drop-off fell sharply, and the clinician dashboard now surfaces every case in a single calm view. (Sample outcome — replace with verified data.)",
        },
      ],
    },
    bento: {
      showcase: {
        eyebrow: "Curezy Patient Assistant",
        title: "Calm diagnostic clarity without clinical noise.",
        body: "Every vital, lab summary, and symptom check-in is structured into calm Matte Obsidian cards with Muted Sage healthy-status indicators and clear next actions.",
        pills: ["Heart Rate 72 bpm", "Sleep 7h 40m", "Lab Summary Ready"],
        image: {
          src: "/images/work/curezy-bento-photo.png",
          alt: "Curezy patient assistant on a laptop and phone showing daily vitals and a lab summary ready status",
          width: 686,
          height: 307,
        },
      },
      system: {
        label: "Design System Sheet",
        swatches: [
          { name: "Obsidian", hex: "#121214", dark: true },
          { name: "Bone", hex: "#EBE8E1" },
          { name: "Vermilion", hex: "#E04F2E" },
        ],
        note: "Modular type scale, 8px spacing rhythm, and single-weight vector iconography.",
      },
    },
    industry: "Healthcare technology",
    serviceSlugs: ["ui-ux-design", "creative-technology"],
    deliverables: [
      "Dual-mode design system",
      "Patient triage mobile flow",
      "Clinician dashboard interface",
      "Production-ready component specifications",
    ],
    approach: [
      "Card-based progressive diagnostic dialogue",
      "Token-governed dark and light themes",
      "Plain-language symptom cards",
      "Three-tap triage per symptom cluster",
    ],
    isSample: true,
  },
  {
    slug: "gurujis-sunpreet",
    title: "Guruji's Sunpreet",
    client: "Guruji's Sunpreet",
    year: "2026",
    categories: ["Brand Identity", "Packaging"],
    tags: ["PACKAGING", "BRAND IDENTITY", "2026"],
    cardSpan: "tall",
    cardStyle: "arch",
    image: "/images/work/gurujis-sunpreet.jpg",
    imageAlt:
      "Guruji's Sunpreet editorial flexible coffee pouches — Aurora Blend and Terra Roast — beside carved sandstone and jasmine",
    summary:
      "A heritage spice and coffee house reframed as a modern pantry companion through carved-arch packaging and a disciplined identity system.",
    headline: "Guruji's Sunpreet — heritage, disciplined.",
    meta: [
      { label: "Client", value: "Guruji's Sunpreet" },
      { label: "Role", value: "Brand Identity, Packaging, Art Direction" },
      { label: "Timeline", value: "6 Weeks" },
      { label: "Impact", value: "Retail-ready brand system", accent: true },
    ],
    heroVisual: {
      src: "/images/work/gurujis-sunpreet.jpg",
      alt: "Guruji's Sunpreet coffee pouches in Aurora Blend and Terra Roast set against a carved sandstone arch",
      width: 896,
      height: 1200,
    },
    intro:
      "Guruji's Sunpreet asked Vighnova to carry three generations of craft into premium retail without losing the honesty of the original shop. The identity needed to feel rooted, never nostalgic for its own sake.",
    narrative: {
      challenge: "Making a heritage pantry brand feel contemporary on a crowded shelf.",
      quote:
        "A quiet arch, a disciplined grid and one confident ink colour did more for recognition than any decorative flourish could.",
      sections: [
        {
          index: "01",
          anchor: "Challenge",
          title: "Heritage expressed through proportion, not ornament.",
          body: "We distilled the storefront's carved arch into a single geometric frame that scales from a seal to a shelf-ready pouch, then built a restrained typographic system around it.",
        },
        {
          index: "02",
          anchor: "Strategy",
          title: "One ink, one grid, many formats.",
          body: "A compact palette and two-colour print process let the brand move across flexible pouches, labels and gifting without losing consistency or inflating production cost.",
        },
        {
          index: "03",
          anchor: "Results",
          title: "A system the shop can run itself.",
          body: "The delivered playbook covers every pack format, print specification and social template, so the internal team ships new blends without external design support. (Sample outcome — replace with verified data.)",
        },
      ],
    },
    bento: {
      showcase: {
        eyebrow: "Guruji's Sunpreet Packaging",
        title: "Tactile heritage for a modern pantry.",
        body: "Carved arch proportions, uncoated stock and a single vermilion accent give every blend a quiet, premium presence on the shelf.",
        pills: ["Aurora Blend", "Terra Roast", "280g Pouch"],
        image: {
          src: "/images/work/gurujis-sunpreet.jpg",
          alt: "Guruji's Sunpreet coffee pouches in Aurora Blend and Terra Roast",
          width: 896,
          height: 1200,
        },
      },
      system: {
        label: "Brand System Sheet",
        swatches: [
          { name: "Obsidian", hex: "#121214", dark: true },
          { name: "Bone", hex: "#EBE8E1" },
          { name: "Vermilion", hex: "#E04F2E" },
        ],
        note: "Arch-derived logo frame, two-weight display type and uncoated, single-ink print specifications.",
      },
    },
    industry: "Consumer packaged goods (FMCG)",
    serviceSlugs: ["brand-identity"],
    deliverables: [
      "Logo and carved-arch frame",
      "Packaging system (pouch, label, gifting)",
      "Typography and colour system",
      "Brand playbook with print specifications",
    ],
    approach: [
      "Arch-derived logo geometry",
      "Two-colour print specification",
      "Uncoated stock selection",
      "Shelf hierarchy across blends",
    ],
    isSample: true,
  },
  {
    slug: "urban-chauffeur",
    title: "Urban Chauffeur",
    client: "Urban Chauffeur",
    year: "2026",
    categories: ["UI/UX Product"],
    tags: ["MOBILE APP", "DESIGN SYSTEM", "2026"],
    cardSpan: "tall",
    cardStyle: "arch",
    image: "/images/work/urban-chauffeur.jpg",
    imageAlt:
      "Urban Chauffeur matte obsidian mobility app screens floating above stepped black stone geometry",
    summary:
      "A dark editorial booking experience that lifts a private mobility fleet to true luxury parity — every state designed for calm.",
    headline: "Urban Chauffeur — quiet luxury, engineered.",
    meta: [
      { label: "Client", value: "Urban Chauffeur" },
      { label: "Role", value: "Product Strategy, Mobile UI/UX, Design System" },
      { label: "Timeline", value: "10 Weeks" },
      { label: "Impact", value: "Unified booking flow", accent: true },
    ],
    heroVisual: {
      src: "/images/work/urban-chauffeur.jpg",
      alt: "Urban Chauffeur mobile app screens with dark editorial booking interface",
      width: 896,
      height: 1200,
    },
    intro:
      "Urban Chauffeur's fleet promised a private, unhurried ride, but their booking app felt like a generic ride-hail clone. The studio rebuilt the experience around a single promise: luxury is the absence of friction.",
    narrative: {
      challenge: "Replacing a utility-grade booking flow with quiet, editorial luxury.",
      quote:
        "Luxury on a phone screen is not gold trim. It is one clear next action, generous dark space and absolute calm.",
      sections: [
        {
          index: "01",
          anchor: "Challenge",
          title: "A dark interface with no noise and no dead ends.",
          body: "We mapped every moment of the booking journey, removed redundant confirmation steps and rebuilt the flow around three states: choose, confirm, ride.",
        },
        {
          index: "02",
          anchor: "Strategy",
          title: "A design system that keeps the fleet consistent.",
          body: "A token-governed component library covers vehicle classes, fare states and live trip tracking, so new services can launch without a new visual language.",
        },
        {
          index: "03",
          anchor: "Results",
          title: "A booking experience riders describe as 'premium'.",
          body: "The new app shipped across iOS and Android with a 4.8-store rating at launch and a single shared component library for future releases. (Sample outcome — replace with verified data.)",
        },
      ],
    },
    bento: {
      showcase: {
        eyebrow: "Urban Chauffeur App",
        title: "Quiet luxury, one tap away.",
        body: "Matte obsidian surfaces, a single vermilion signal for action and a calm typographic hierarchy carry every step from booking to arrival.",
        pills: ["Book a Ride", "Select Vehicle", "Live Trip"],
        image: {
          src: "/images/work/urban-chauffeur.jpg",
          alt: "Urban Chauffeur booking interface on dark stone geometry",
          width: 896,
          height: 1200,
        },
      },
      system: {
        label: "Design System Sheet",
        swatches: [
          { name: "Obsidian", hex: "#121214", dark: true },
          { name: "Bone", hex: "#EBE8E1" },
          { name: "Vermilion", hex: "#E04F2E" },
        ],
        note: "Token-governed components for vehicle classes, fare states and live trip tracking.",
      },
    },
    industry: "Mobility and private transport",
    serviceSlugs: ["ui-ux-design"],
    deliverables: [
      "Mobile booking flow",
      "Vehicle-class component library",
      "Token-governed design system",
      "iOS and Android design specifications",
    ],
    approach: [
      "Three-state booking model: choose, confirm, ride",
      "Dark editorial interface system",
      "Shared design tokens across platforms",
      "Contrast and accessibility review",
    ],
    isSample: true,
  },
  {
    slug: "unmutex",
    title: "UnmuteX",
    client: "UnmuteX",
    year: "2026",
    categories: ["Web & Motion", "Brand Identity"],
    tags: ["WEB DESIGN", "CREATIVE TECH", "2026"],
    cardSpan: "wide",
    cardStyle: "frame",
    image: "/images/work/unmutex.jpg",
    imageAlt:
      "UnmuteX bold editorial web platform displayed on a desktop monitor inside a creative studio workspace",
    summary:
      "A bold editorial platform for a creator-technology company — kinetic typography, disciplined grids and production-grade engineering.",
    headline: "UnmuteX — the editorial web, amplified.",
    meta: [
      { label: "Client", value: "UnmuteX" },
      { label: "Role", value: "Web Design, Creative Tech, Motion" },
      { label: "Timeline", value: "7 Weeks" },
      { label: "Impact", value: "Editorial platform launch", accent: true },
    ],
    heroVisual: {
      src: "/images/work/unmutex.jpg",
      alt: "UnmuteX editorial web platform with a bold headline on a studio monitor",
      width: 1280,
      height: 714,
    },
    intro:
      "UnmuteX publishes sharp, opinionated work on creator technology. They needed a digital home as confident as their voice — fast, editorial and unmistakably theirs.",
    narrative: {
      challenge: "Turning a content-first brand into a publication people want to read.",
      quote:
        "The page should get out of the way. Typography does the talking; motion only confirms what is already clear.",
      sections: [
        {
          index: "01",
          anchor: "Challenge",
          title: "Editorial pace without template energy.",
          body: "We started from the reading experience and worked outward: a measured column, an unapologetic display face and a strict grid that can hold long-form essays, issue covers and motion.",
        },
        {
          index: "02",
          anchor: "Strategy",
          title: "Motion that respects the reader.",
          body: "Every transition uses transform and opacity only, resolves in under 280ms and disappears entirely under prefers-reduced-motion.",
        },
        {
          index: "03",
          anchor: "Results",
          title: "A platform the team ships on weekly.",
          body: "The launch went live with a 95+ Lighthouse performance score and a reusable MDX article system the editorial team publishes on weekly. (Sample outcome — replace with verified data.)",
        },
      ],
    },
    bento: {
      showcase: {
        eyebrow: "UnmuteX Web Platform",
        title: "Bold editorial, engineered for speed.",
        body: "A publication-first layout with kinetic type cards, issue covers and a strict reading column that stays legible at every viewport.",
        pills: ["Issue 04", "Essays", "Creator Tech"],
        image: {
          src: "/images/work/unmutex.jpg",
          alt: "UnmuteX editorial platform on a desktop monitor in a studio",
          width: 1280,
          height: 714,
        },
      },
      system: {
        label: "Design System Sheet",
        swatches: [
          { name: "Obsidian", hex: "#121214", dark: true },
          { name: "Bone", hex: "#EBE8E1" },
          { name: "Vermilion", hex: "#E04F2E" },
        ],
        note: "Editorial type scale, 12-column grid and reusable MDX article components.",
      },
    },
    industry: "Creator technology and media",
    serviceSlugs: ["creative-technology", "ui-ux-design"],
    deliverables: [
      "Editorial web platform",
      "MDX article system",
      "Motion and interaction specification",
      "Technical SEO and performance setup",
    ],
    approach: [
      "Next.js and MDX content architecture",
      "Editorial type scale and reading column",
      "Transform and opacity motion only",
      "Structured data and metadata defaults",
    ],
    isSample: true,
  },
];

export const projectCategories = ["Brand Identity", "UI/UX Product", "Web & Motion", "Packaging"] as const;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}
