import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Vighnova Studio collects, uses and protects the information you share through our website and project inquiries.",
  path: "/privacy",
  noIndex: true,
});

const sections = [
  {
    heading: "Information we collect",
    body: "When you submit a project inquiry we collect the details you choose to share — your name, work email, company or website, project type, budget range, timeline and brief. We also collect anonymous, aggregated analytics when analytics is enabled, subject to your consent where required.",
  },
  {
    heading: "How we use it",
    body: "We use inquiry details solely to respond to you, scope your project and improve our services. We never sell personal data. We do not add you to marketing lists without explicit opt-in.",
  },
  {
    heading: "Storage and processors",
    body: "Inquiry data is delivered by email through a transactional email provider configured in our environment. Analytics, when enabled, is processed by the provider configured by the studio (e.g. Google Analytics 4). Access is limited to Vighnova Studio team members who need it to respond to you.",
  },
  {
    heading: "Your rights",
    body: `You can request access to, correction of, or deletion of your personal data at any time by writing to ${siteConfig.email}. We will respond within a reasonable period and in line with applicable Indian data protection law.`,
  },
  {
    heading: "Cookies",
    body: "This website does not set advertising cookies by default. If analytics or pixels are enabled via environment configuration, they load only after your consent where required by law.",
  },
  {
    heading: "Contact",
    body: `Questions about this policy? Email ${siteConfig.email} or write to Vighnova Studio, ${siteConfig.location.city}, ${siteConfig.location.region}, ${siteConfig.location.country}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <article className="bg-bone pb-16 pt-[100px] lg:pb-24 lg:pt-[124px]">
        <div className="container-page flex max-w-[860px] flex-col gap-8">
          <SectionLabel index="/ Legal" label="Privacy" />
          <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.03em]">
            Privacy policy
          </h1>
          <p className="text-[18px] leading-[27px] text-obsidian/85">
            This policy explains what Vighnova Studio collects through this website, why, and
            how you can exercise your rights. It is a plain-language template — have it reviewed
            against your jurisdiction before publishing.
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
