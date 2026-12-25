import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/JsonLd";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WorkGrid } from "@/components/work/WorkGrid";
import { projects } from "@/content/projects";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Selected Work — Brand Identity, UI/UX & Creative Web Case Studies",
  description:
    "Selected work by Vighnova Studio — brand identity, packaging, UI/UX product design and creative web engineering case studies for ambitious Indian and international brands.",
  path: "/work",
  keywords: [
    "creative agency portfolio India",
    "UI UX design case studies",
    "brand identity portfolio",
    "packaging design case study",
  ],
});

export default function WorkPage() {
  return (
    <>
      <section
        aria-labelledby="work-heading"
        className="bg-bone pb-16 pt-[100px] lg:pb-[120px] lg:pt-[124px]"
      >
        <div className="container-page">
          <div className="mb-6">
            <SectionLabel index="/ 01 ०१" label="Selected Work (2024–2026)" />
          </div>
          <WorkGrid
            projects={projects}
            heading={
              <h1
                id="work-heading"
                className="font-display text-[clamp(2.75rem,5.8vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]"
              >
                Proof in
                <br />
                execution.
              </h1>
            }
          />
        </div>
      </section>
      <OrnamentStrip />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <Footer />
    </>
  );
}
