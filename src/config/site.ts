export const siteConfig = {
  name: "Vighnova Studio",
  shortName: "Vighnova",
  nameDevanagari: "विघ्नोवा स्टूडियो",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://vighnova.studio").replace(/\/$/, ""),
  locale: "en_IN",
  tagline: "Crafted in Indore — rooted in heritage, built for the world.",
  description:
    "Vighnova Studio is an Indian-rooted creative technology studio in Indore — brand identity, UI/UX product design and creative web engineering for ambitious founders and category-defining brands.",
  email: "hello@vighnova.studio",
  location: {
    city: "Indore",
    region: "Madhya Pradesh",
    country: "India",
    countryCode: "IN",
   latitude: 22.7196,
    longitude: 75.8577,
  },
  founded: "2024",
  availability: "Available Q1 2027",
  // Verified NAP details are supplied through environment variables. Until then
  // the UI renders clearly-marked placeholders instead of invented facts.
  nap: {
    streetAddress: process.env.NEXT_PUBLIC_BUSINESS_STREET_ADDRESS ?? "",
    phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE ?? "",
    googleBusinessUrl: process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL ?? "",
  },
  /* Placeholder profile URLs — replace with verified studio profiles before launch. */
  socials: [
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "https://www.linkedin.com/company/vighnova-studio" },
    { label: "X", href: process.env.NEXT_PUBLIC_SOCIAL_X || "https://x.com/vighnovastudio" },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "https://www.instagram.com/vighnova.studio" },
    { label: "Dribbble", href: process.env.NEXT_PUBLIC_SOCIAL_DRIBBBLE || "https://dribbble.com/vighnova" },
  ],
  keywords: [
    "branding agency in Indore",
    "creative agency in Indore",
    "UI UX design agency in Indore",
    "website development agency in Indore",
    "digital design studio in Indore",
    "branding agency in India",
    "brand identity design studio",
    "UI UX design agency India",
    "product design agency India",
    "creative technology studio India",
    "brand identity studio",
    "digital product design agency",
    "creative technology studio",
    "UI UX design services",
    "custom web experience development",
  ],
} as const;

export const isIndexable = process.env.NEXT_PUBLIC_NOINDEX !== "true";
