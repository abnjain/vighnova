import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  CapabilityRows,
  EngagementModels,
  ProcessBand,
} from "@/components/services/ServicesSections";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { servicesPageFaqs } from "@/content/faqs";
import { services } from "@/content/services";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services — Brand Identity, UI/UX Design & Creative Technology",
  description:
    "End-to-end design and digital engineering from Vighnova Studio, Indore — brand identity, web and product UI/UX, design systems, creative technology and motion for brands in India and worldwide.",
  path: "/services",
  keywords: [
    "brand identity design services",
    "UI UX design agency India",
    "website design and development agency",
    "design system services",
    "creative technology services",
    "branding agency in Indore",
  ],
});

export default function ServicesPage() {
  return (
    <>
      {/* Hero intro */}
      <section
        aria-labelledby="services-heading"
        className="bg-bone pb-14 pt-[100px] lg:pb-24 lg:pt-[124px]"
      >
        <div className="container-page flex flex-col gap-8">
          <SectionLabel index="/ 01 ०१" label="Capabilities" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <h1
              id="services-heading"
              className="font-display text-[clamp(2.6rem,5.6vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] lg:col-span-8"
            >
              End-to-end design &amp;
              <br />
              digital engineering.
            </h1>
            <div className="flex flex-col items-start gap-3.5 lg:col-span-4 lg:items-end">
              <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
              <p className="max-w-[320px] text-[18px] leading-[27px] text-obsidian/85 lg:text-right">
                Senior-led, conversion-engineered craft built without agency bloat. Every
                engagement pairs brand clarity with production-grade execution.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="type-label inline-flex items-center gap-2 rounded-full border border-obsidian/25 px-[17px] py-[9px] text-obsidian transition-colors duration-150 hover:border-obsidian hover:bg-obsidian hover:text-bone"
              >
                {service.name}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CapabilityRows />

      <OrnamentStrip className="mt-16 lg:mt-[120px]" />

      <ProcessBand />

      <OrnamentStrip />

      <EngagementModels />

      <FaqSection
        id="services-faq"
        index="/ 04 ०४"
        label="Questions"
        title="Before you brief us."
        intro="How engagements are scoped, how long they take and the technology we build with."
        faqs={servicesPageFaqs}
        seeAllHref="/faq"
        seeAllLabel="Read all questions"
        className="pb-16 pt-4 lg:pb-[120px]"
      />

      <JsonLd
        data={[
          ...services.map((service) => serviceSchema(service)),
          webPageSchema({
            path: "/services",
            name: "Services — Brand Identity, UI/UX Design & Creative Technology",
            description:
              "End-to-end design and digital engineering from Vighnova Studio — brand identity, web and product UI/UX, design systems, creative technology and motion.",
          }),
          faqSchema(servicesPageFaqs, "/services"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <Footer />
    </>
  );
}
