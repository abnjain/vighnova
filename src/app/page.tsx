import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import { CapabilitiesGrid } from "@/components/home/CapabilitiesGrid";
import { FeaturedImpact } from "@/components/home/FeaturedImpact";
import { Hero } from "@/components/home/Hero";
import { JournalSection } from "@/components/home/JournalSection";
import { ProofBand } from "@/components/home/ProofBand";
import { Testimonials } from "@/components/home/Testimonials";
import { JsonLd } from "@/components/shared/JsonLd";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const homeDescription =
  "Vighnova Studio is an Indian-rooted creative technology studio in Indore — brand identity, UI/UX product design and creative web engineering for ambitious founders and category-defining brands worldwide.";

export const metadata: Metadata = buildMetadata({
  title: "Vighnova Studio — Creative Technology, Branding & UI/UX Studio in Indore, India",
  description: homeDescription,
  path: "/",
  keywords: [
    "creative agency in Indore",
    "branding agency in Indore",
    "UI UX design agency in India",
    "creative technology studio India",
    "brand identity design studio",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofBand />
      <CapabilitiesGrid />
      <OrnamentStrip />
      <JournalSection />
      <OrnamentStrip />
      <FeaturedImpact />
      <Testimonials />
      <Footer />
      <JsonLd
        data={[
          webPageSchema({
            path: "/",
            name: "Vighnova Studio — Creative Technology, Branding & UI/UX Studio in Indore, India",
            description: homeDescription,
          }),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
        ]}
      />
    </>
  );
}
