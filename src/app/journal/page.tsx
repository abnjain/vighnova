import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/JsonLd";
import { JournalCard } from "@/components/journal/JournalCard";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { RangoliDivider } from "@/components/ui/RangoliDivider";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { journalPosts } from "@/content/journal";
import { breadcrumbSchema } from "@/lib/schema";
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
            <p className="max-w-[420px] text-[18px] leading-[27px] text-obsidian/85 lg:text-right">
              Essays and field notes on brand systems, UI/UX, product engineering and creative
              technology — written by the Vighnova collective in Indore.
            </p>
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
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/journal" },
        ])}
      />
      <Footer />
    </>
  );
}
