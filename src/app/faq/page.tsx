import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { DefinitionList } from "@/components/shared/DefinitionList";
import { JsonLd } from "@/components/shared/JsonLd";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { RangoliDivider } from "@/components/ui/RangoliDivider";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { definitions } from "@/content/definitions";
import { faqGroups } from "@/content/faqs";
import {
  breadcrumbSchema,
  definedTermSetSchema,
  faqSchema,
  webPageSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const allFaqs = faqGroups.flatMap((group) => group.items);

export const metadata: Metadata = buildMetadata({
  title: "FAQ — Branding, UI/UX, Web Development & How We Work",
  description:
    "Direct answers about branding, brand architecture, UI/UX and product design, web development, SEO, pricing bands, timelines and how Vighnova Studio works with clients in India and worldwide.",
  path: "/faq",
  keywords: [
    "what does a branding agency do",
    "what is brand architecture",
    "difference between UI and UX",
    "what is a design system",
    "how much does a website cost India",
    "branding agency FAQ",
  ],
});

export default function FaqPage() {
  return (
    <>
      <section
        aria-labelledby="faq-heading"
        className="bg-bone pb-12 pt-[100px] lg:pb-16 lg:pt-[124px]"
      >
        <div className="container-page flex flex-col gap-8">
          <SectionLabel index="/ ०१" label="Questions & answers" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <h1
              id="faq-heading"
              className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] lg:col-span-7"
            >
              Questions,
              <br />
              answered.
            </h1>
            <p className="max-w-[420px] text-[18px] leading-[27px] text-obsidian/85 lg:col-span-5 lg:pt-2">
              Plain-language answers about branding, UI/UX, web development and what it is like
              to work with Vighnova Studio — written by the people who do the work.
            </p>
          </div>
          <RangoliDivider />
        </div>
      </section>

      <section aria-label="FAQ topics" className="bg-bone pb-16 lg:pb-24">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky topic index */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="FAQ topics"
              className="sticky top-28 flex flex-col gap-1 border-l border-obsidian/15 pl-4"
            >
              <p className="type-label mb-2 text-obsidian/75">On this page</p>
              {faqGroups.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="py-1.5 text-[15px] leading-5 text-obsidian/80 transition-colors duration-150 hover:text-obsidian"
                >
                  {group.title}
                </a>
              ))}
              <a
                href="#glossary"
                className="py-1.5 text-[15px] leading-5 text-obsidian/80 transition-colors duration-150 hover:text-obsidian"
              >
                Glossary
              </a>
              <Link
                href="/contact"
                className="type-label mt-4 text-obsidian transition-colors duration-150 hover:text-vermilion"
              >
                Ask a question →
              </Link>
            </nav>
          </aside>

          {/* Answer groups */}
          <div className="flex flex-col gap-14 lg:col-span-9">
            {faqGroups.map((group) => (
              <section
                key={group.id}
                id={group.id}
                aria-labelledby={`${group.id}-heading`}
                className="scroll-mt-28"
              >
                <div className="flex flex-col gap-2">
                  <h2
                    id={`${group.id}-heading`}
                    className="font-display text-[28px] font-bold leading-8 tracking-[-0.03em] sm:text-[36px] sm:leading-9"
                  >
                    {group.title}
                  </h2>
                  {group.intro && (
                    <p className="max-w-[640px] text-[16px] leading-6 text-slate-ink">
                      {group.intro}
                    </p>
                  )}
                </div>
                <div className="mt-4 flex flex-col">
                  {group.items.map((faq) => (
                    <div
                      key={faq.question}
                      className="flex flex-col gap-2 border-t border-obsidian/15 py-6"
                    >
                      <h3 className="font-display text-[20px] font-bold leading-6 tracking-[-0.02em] sm:text-[22px] sm:leading-7">
                        {faq.question}
                      </h3>
                      <p className="max-w-[680px] text-[16px] leading-6 text-obsidian/85">
                        {faq.answer}
                      </p>
                      {faq.link && (
                        <Link
                          href={faq.link.href}
                          className="type-label mt-1 inline-flex items-center gap-2 text-obsidian transition-colors duration-150 hover:text-vermilion"
                        >
                          {faq.link.label}
                          <span aria-hidden="true">→</span>
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <div id="glossary" className="scroll-mt-28 pb-16 lg:pb-24">
        <DefinitionList
          terms={definitions}
          index="/ ०२"
          label="Glossary"
          title="Design and technology terms, defined"
        />
      </div>

      <OrnamentStrip />
      <Footer />

      <JsonLd
        data={[
          webPageSchema({
            path: "/faq",
            name: "FAQ — Branding, UI/UX, Web Development & How We Work",
            description:
              "Direct answers about branding, UI/UX, web development, pricing bands and working with Vighnova Studio.",
          }),
          faqSchema(allFaqs, "/faq"),
          definedTermSetSchema(definitions, "/faq"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
    </>
  );
}
