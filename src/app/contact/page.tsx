import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactLeftPanel, ContactRightPanel } from "@/components/contact/ContactPanel";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { contactPageFaqs } from "@/content/faqs";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const contactDescription =
  "Start a brand identity, UI/UX design or creative web project with Vighnova Studio in Indore, India. Share your project type, budget and timeline — we respond to every serious inquiry within 24 hours.";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Start a Project in Indore & Worldwide",
  description: contactDescription,
  path: "/contact",
  keywords: [
    "contact creative agency Indore",
    "hire UI UX designer India",
    "brand identity agency inquiry",
    "website development inquiry Indore",
  ],
});

const nextSteps = [
  {
    title: "Send your brief",
    body: "Share what you are building, an indicative budget band and your timeline. It takes about two minutes.",
  },
  {
    title: "Hear back within 24 hours",
    body: "Every serious inquiry gets a personal reply from the studio and a calendar link for a discovery call.",
  },
  {
    title: "Discovery and written proposal",
    body: "We align on scope, milestones, fixed deliverables and price — in writing — before any work begins.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section aria-label="Project inquiry" className="bg-bone pb-16 pt-[100px] lg:pb-20 lg:pt-[112px]">
        <div className="container-page">
          <div className="grid grid-cols-1 overflow-hidden rounded-[12px] border border-obsidian/15 lg:grid-cols-12">
            <ContactLeftPanel />
            <ContactRightPanel>
              <ContactForm />
            </ContactRightPanel>
          </div>
        </div>
      </section>

      <section aria-labelledby="next-steps-heading" className="bg-bone pb-16 pt-4 lg:pb-[96px]">
        <div className="container-page flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <SectionLabel index="/ 02 ०२" label="What happens next" />
            <h2 id="next-steps-heading" className="type-headline-lg text-obsidian">
              From brief to kickoff.
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {nextSteps.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-3 border-t border-obsidian/15 pt-5">
                <span className="type-label text-obsidian/75">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[20px] font-bold leading-6 tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="max-w-[360px] text-[16px] leading-6 text-obsidian/85">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection
        id="contact-faq"
        index="/ 03 ०३"
        label="Questions"
        title="Before you inquire."
        intro="Response times, indicative budgets and what happens after you send a brief."
        faqs={contactPageFaqs}
        seeAllHref="/faq"
        seeAllLabel="Read all questions"
        className="pb-16 pt-0 lg:pb-[120px]"
      />

      <OrnamentStrip />
      <JsonLd
        data={[
          webPageSchema({
            path: "/contact",
            name: "Contact — Start a Project in Indore & Worldwide",
            description: contactDescription,
            type: "ContactPage",
          }),
          faqSchema(contactPageFaqs, "/contact"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <Footer />
    </>
  );
}
