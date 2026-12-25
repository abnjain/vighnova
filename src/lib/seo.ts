import type { Metadata } from "next";
import { isIndexable, siteConfig } from "@/config/site";

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  ogImage?: string;
  ogImageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noIndex?: boolean;
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Build consistent, unique metadata for a page (title, canonical, Open Graph, X card). */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = "/opengraph-image",
  ogImageAlt = `${siteConfig.name} — ${siteConfig.tagline}`,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  noIndex = false,
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const ogTitle = title.includes(siteConfig.shortName) ? title : `${title} — ${siteConfig.shortName}`;

  return {
    title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": "/rss.xml" },
    },
    robots: noIndex || !isIndexable ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: type === "article" ? "article" : "website",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: ogTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogImageAlt }],
      ...(type === "article" && publishedTime
        ? { publishedTime, modifiedTime: modifiedTime ?? publishedTime, authors }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImage],
    },
  };
}
