import { siteConfig } from "@/config/site";
import { getAuthor } from "@/content/authors";
import { absoluteUrl } from "@/lib/seo";
import type { Author, Faq, GlossaryTerm, JournalPost, Project, Service } from "@/types";

/**
 * Schema.org JSON-LD builders.
 * Rules:
 *  - only facts that are visible on the page or verified in config are emitted;
 *  - entity identifiers (@id) are stable and reused across graph references;
 *  - `sameAs` contains only verified official profiles (env-supplied);
 *  - no invented ratings, reviews, awards or credentials.
 */

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;
const JOURNAL_ID = `${siteConfig.url}/journal#blog`;

const AREA_SERVED = [
  { "@type": "Country", name: "India" },
  { "@type": "Place", name: "Worldwide" },
];

/** ProfessionalService (a LocalBusiness/Organization subtype) — the studio entity. */
export function organizationSchema() {
  const { nap, location, email } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: siteConfig.nameDevanagari,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      "@id": `${siteConfig.url}/#logo`,
      url: absoluteUrl("/images/graphics/logo-emblem.svg"),
      caption: siteConfig.name,
    },
    image: absoluteUrl("/opengraph-image"),
    email,
    telephone: nap.phone || undefined,
    foundingDate: siteConfig.founded,
    address: {
      "@type": "PostalAddress",
      ...(nap.streetAddress ? { streetAddress: nap.streetAddress } : {}),
      addressLocality: location.city,
      addressRegion: location.region,
      addressCountry: location.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.latitude,
      longitude: location.longitude,
    },
    areaServed: AREA_SERVED,
    knowsLanguage: ["en", "hi"],
    ...(siteConfig.verifiedSameAs.length > 0 ? { sameAs: [...siteConfig.verifiedSameAs] } : {}),
    hasMap: nap.googleBusinessUrl || undefined,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email,
        areaServed: ["IN", "Worldwide"],
        availableLanguage: ["English", "Hindi"],
      },
    ],
    knowsAbout: [
      "Brand strategy",
      "Brand architecture",
      "Brand identity design",
      "Packaging design",
      "UI/UX design",
      "Design systems",
      "Product design",
      "Web development",
      "Creative technology",
      "Motion design",
      "Technical SEO",
    ],
    makesOffer: [
      { name: "Brand Architecture & Identity", slug: "brand-identity" },
      { name: "Web & Product UI/UX", slug: "ui-ux-design" },
      { name: "Creative Tech & Motion", slug: "creative-technology" },
    ].map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${siteConfig.url}/services/${service.slug}#service`,
        name: service.name,
        url: absoluteUrl(`/services/${service.slug}`),
      },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    alternateName: siteConfig.nameDevanagari,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl("/opengraph-image"),
      width: 1200,
      height: 630,
    },
  };
}

export function collectionPageSchema({
  path,
  name,
  description,
  items,
  partOf,
}: {
  path: string;
  name: string;
  description: string;
  items: { name: string; path: string }[];
  partOf?: { "@type": "Blog" | "CollectionPage"; "@id": string; name?: string };
}) {
  return {
    ...webPageSchema({ path, name, description, type: "CollectionPage" }),
    ...(partOf ? { isPartOf: partOf } : {}),
    mainEntity: {
      "@type": "ItemList",
      name,
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(item.path),
        name: item.name,
      })),
    },
  };
}

export function blogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": JOURNAL_ID,
    name: `${siteConfig.name} Journal`,
    description:
      "Essays and field notes on brand systems, UI/UX, product engineering and creative technology from Vighnova Studio.",
    url: absoluteUrl("/journal"),
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}/services/${service.slug}#service`,
    name: service.headline,
    serviceType: service.name,
    description: service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} capabilities`,
      itemListElement: service.capabilities.map((capability) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: capability },
      })),
    },
  };
}

export function personSchema(author: Author): Record<string, unknown> {
  return {
    "@type": "Person",
    "@id": `${siteConfig.url}/#person-${author.slug}`,
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    ...(author.avatar ? { image: absoluteUrl(author.avatar) } : {}),
    worksFor: { "@id": ORG_ID },
  };
}

export function articleSchema(post: JournalPost) {
  const author = getAuthor(post.authorSlug);
  const path = `/journal/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(path)}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.dateModified,
    inLanguage: "en-IN",
    articleSection: post.category,
    keywords: post.tags.join(", "),
    wordCount: post.sections.reduce(
      (total, section) =>
        total + section.body.join(" ").split(/\s+/).length + section.heading.split(/\s+/).length,
      post.intro.split(/\s+/).length,
    ),
    image: [absoluteUrl(post.heroImage)],
    author: personSchema(author),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@type": "Blog", "@id": JOURNAL_ID, name: `${siteConfig.name} Journal` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${absoluteUrl(path)}#webpage` },
    ...(post.references && post.references.length > 0
      ? {
          citation: post.references.map((reference) => ({
            "@type": "WebPage",
            name: reference.label,
            url: reference.href,
          })),
        }
      : {}),
  };
}

export function creativeWorkSchema(project: Project) {
  const path = `/work/${project.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(path)}#case-study`,
    name: `${project.title} — case study`,
    headline: project.headline,
    description: project.summary,
    abstract: project.intro,
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    genre: project.categories.join(", "),
    about: { "@type": "Thing", name: project.industry },
    keywords: [...project.categories, project.industry, ...project.tags].join(", "),
    dateCreated: project.year,
    url: absoluteUrl(path),
    image: absoluteUrl(project.image),
    mainEntityOfPage: { "@id": `${absoluteUrl(path)}#webpage` },
  };
}

export function faqSchema(faqs: Faq[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    url: absoluteUrl(path),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function definedTermSetSchema(terms: GlossaryTerm[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${absoluteUrl(path)}#glossary`,
    name: `${siteConfig.name} — design & technology glossary`,
    url: absoluteUrl(path),
    hasDefinedTerm: terms.map((item) => ({
      "@type": "DefinedTerm",
      "@id": `${absoluteUrl(path)}#term-${item.term.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      name: item.term,
      description: item.definition,
      inDefinedTermSet: { "@id": `${absoluteUrl(path)}#glossary` },
      sameAs: absoluteUrl(`/services/${item.service}`),
    })),
  };
}
