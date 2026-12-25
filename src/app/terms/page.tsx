import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "The terms that govern your use of the Vighnova Studio website, content and project inquiry forms.",
  path: "/terms",
  noIndex: true,
});

const sections = [
  {
    heading: "Using this website",
    body: "This website is provided for information about Vighnova Studio and our services. You may browse, share links and reference our work; you may not scrape, copy or republish substantial portions of the site or its visuals without written permission.",
  },
  {
    heading: "Intellectual property",
    body: "All brand names, design systems, illustrations, typography pairings, text and code on this site are the property of Vighnova Studio unless otherwise stated. Client work shown on this site remains the property of the respective clients and is displayed as sample portfolio content.",
  },
  {
    heading: "Sample content",
    body: "Portfolio case studies, founder stories, journal essays and metrics shown on this website are sample content that demonstrates the studio's design direction. Verified client work and approved figures replace them at launch.",
  },
  {
    heading: "Project engagements",
    body: `Nothing on this website creates a client relationship or a binding engagement. Engagements are governed by a signed proposal or statement of work. Budget ranges and timelines shown on the site are indicative.`,
  },
  {
    heading: "Limitation of liability",
    body: "We make reasonable efforts to keep information accurate and links working, but the site is provided \"as is\" without warranties. Vighnova Studio is not liable for indirect losses arising from use of this website.",
  },
  {
    heading: "Contact",
    body: `Questions about these terms? Email ${siteConfig.email}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <article className="bg-bone pb-16 pt-[100px] lg:pb-24 lg:pt-[124px]">
        <div className="container-page flex max-w-[860px] flex-col gap-8">
          <SectionLabel index="/ Legal" label="Terms" />
          <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.03em]">
            Terms of use
          </h1>
          <p className="text-[18px] leading-[27px] text-obsidian/85">
            These terms govern your use of the Vighnova Studio website. They are a plain-language
            template — have them reviewed before publishing.
          </p>
          <div className="flex flex-col gap-8 border-t border-obsidian/15 pt-8">
            {sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-2">
                <h2 className="font-display text-[24px] font-bold leading-7 tracking-[-0.02em]">
                  {section.heading}
                </h2>
                <p className="text-[16px] leading-7 text-obsidian/85">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </article>
      <OrnamentStrip />
      <Footer />
    </>
  );
}
