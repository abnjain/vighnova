import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";
import type { JournalPost, Project, Service } from "@/types";

/** Organization + ProfessionalService (LocalBusiness) — only verified facts. */
export function organizationSchema() {
  const { nap, location, socials, email } = siteConfig;
  const sameAs = socials.map((s) => s.href);

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.nameDevanagari,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: absoluteUrl("/images/graphics/logo-emblem.svg"),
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
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    sameAs,
    hasMap: nap.googleBusinessUrl || undefined,
    knowsAbout: [
      "Brand strategy",
      "Brand identity design",
      "Packaging design",
      "UI/UX design",
      "Design systems",
      "Web development",
      "Creative technology",
      "Motion design",
    ],
    makesOffer: [
      "Brand Architecture & Identity",
      "Web & Product UI/UX",
      "Creative Tech & Motion",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteConfig.url}/#organization` },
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
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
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

export function articleSchema(post: JournalPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${siteConfig.url}/journal/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en-IN",
    articleSection: post.category,
    wordCount: post.sections.reduce(
      (total, section) => total + section.body.join(" ").split(/\s+/).length + section.heading.split(/\s+/).length,
      post.intro.split(/\s+/).length,
    ),
    image: [absoluteUrl(post.heroImage)],
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/journal/${post.slug}`) },
  };
}

export function creativeWorkSchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${siteConfig.url}/work/${project.slug}#case-study`,
    name: `${project.title} — case study`,
    headline: project.headline,
    description: project.summary,
    creator: { "@id": `${siteConfig.url}/#organization` },
    genre: project.categories.join(", "),
    dateCreated: project.year,
    url: absoluteUrl(`/work/${project.slug}`),
    image: absoluteUrl(project.image),
  };
}
