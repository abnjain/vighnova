import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactLeftPanel, ContactRightPanel } from "@/components/contact/ContactPanel";
import { JsonLd } from "@/components/shared/JsonLd";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Start a Project in Indore & Worldwide",
  description:
    "Start a brand identity, UI/UX design or creative web project with Vighnova Studio in Indore, India. Share your project type, budget and timeline — we respond to every serious inquiry within 24 hours.",
  path: "/contact",
  keywords: [
    "contact creative agency Indore",
    "hire UI UX designer India",
    "brand identity agency inquiry",
    "website development inquiry Indore",
  ],
});

export default function ContactPage() {
  return (
    <>
      <section aria-label="Project inquiry" className="bg-bone pb-16 pt-[100px] lg:pb-24 lg:pt-[112px]">
        <div className="container-page">
          <div className="grid grid-cols-1 overflow-hidden rounded-[12px] border border-obsidian/15 lg:grid-cols-12">
            <ContactLeftPanel />
            <ContactRightPanel>
              <ContactForm />
            </ContactRightPanel>
          </div>
        </div>
      </section>
      <OrnamentStrip />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Footer />
    </>
  );
}
