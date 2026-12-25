import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/JsonLd";
import { JournalCard } from "@/components/journal/JournalCard";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { RangoliDivider } from "@/components/ui/RangoliDivider";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { journalPosts } from "@/content/journal";
import { siteConfig } from "@/config/site";
import { blogSchema, breadcrumbSchema, collectionPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Journal — Essays on Branding, UI/UX & Creative Technology",
  description:
    "Notes on craft from Vighnova Studio, Indore — original essays on brand systems, UI/UX design, product development, creative technology and Indian architectural design thinking.",
  path: "/journal",
  keywords: [
    "branding insights India",
    "UI UX design articles",
    "creative technology essays",
    "Indian design journal",
  ],
});

export default function JournalPage() {
  return (
    <>
      <section
        aria-labelledby="journal-index-heading"
        className="bg-bone pb-16 pt-[100px] lg:pb-[120px] lg:pt-[124px]"
      >
        <div className="container-page flex flex-col gap-12">
          <div className="flex flex-col gap-6 border-b border-obsidian/10 pb-[29px] lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-4">
              <SectionLabel index="/ ०१" label="Journal — लेख" />
              <h1
                id="journal-index-heading"
                className="type-headline-lg text-obsidian"
              >
                Notes on craft.
              </h1>
              <RangoliDivider className="w-[160px]" />
            </div>
            <div className="flex max-w-[420px] flex-col gap-3 lg:items-end lg:text-right">
              <p className="text-[18px] leading-[27px] text-obsidian/85">
                Essays and field notes on brand systems, UI/UX, product engineering and creative
                technology — written by the Vighnova collective in Indore.
              </p>
              <a
                href="/rss.xml"
                className="type-label inline-flex items-center gap-2 text-obsidian transition-colors duration-150 hover:text-vermilion"
              >
                Subscribe via RSS
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {journalPosts.map((post, index) => (
              <JournalCard key={post.slug} post={post} index={index} headingLevel={2} />
            ))}
          </div>
        </div>
      </section>
      <OrnamentStrip />
      <JsonLd
        data={[
          blogSchema(),
          collectionPageSchema({
            path: "/journal",
            name: "Vighnova Studio Journal",
            description:
              "Essays and field notes on brand systems, UI/UX, product engineering and creative technology.",
            items: journalPosts.map((post) => ({
              name: post.title,
              path: `/journal/${post.slug}`,
            })),
            partOf: { "@type": "Blog", "@id": `${siteConfig.url}/journal#blog`, name: "Vighnova Studio Journal" },
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/journal" },
          ]),
        ]}
      />
      <Footer />
    </>
  );
}
