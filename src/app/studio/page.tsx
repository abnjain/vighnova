import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import Image from "next/image";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { KolamStar } from "@/components/ui/KolamStar";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { SampleNote } from "@/components/ui/SampleNote";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { studioPageFaqs } from "@/content/faqs";
import { studioPrinciples, studioQuotes, team, trustedBy } from "@/content/studio";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Studio — Indian-Rooted Creative Technology Studio in Indore",
  description:
    "Vighnova Studio is a senior-led creative technology studio in Indore, India — 50% Indian architectural heritage, 50% Swiss editorial discipline. Meet the collective behind our brand, product and engineering work.",
  path: "/studio",
  keywords: [
    "digital design studio in Indore",
    "creative technology studio India",
    "design studio in Indore",
    "brand architecture studio",
  ],
});

export default function StudioPage() {
  return (
    <>
      {/* Editorial manifesto hero */}
      <section
        aria-labelledby="studio-heading"
        className="bg-bone pb-14 pt-[100px] lg:pb-24 lg:pt-[124px]"
      >
        <div className="container-page flex flex-col gap-8">
          <SectionLabel index="/ 01 ०१" label="About Vighnova" />
          <h1
            id="studio-heading"
            className="max-w-[1024px] font-display text-[clamp(2.5rem,5.6vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]"
          >
            We build brands that
            <br />
            <span className="text-slate">refuse to blend in</span>
            <span className="text-vermilion">.</span>
          </h1>
          <p className="max-w-[720px] text-[18px] leading-[27px] text-obsidian/85">
            Vighnova Studio is an Indian-rooted creative technology studio based in Indore,
            working with founders and product leaders in India and across the world. We fuse 50%
            Indian architectural heritage with 50% Swiss editorial discipline — strategic brand
            thinking, visual identity, digital product design and technology-driven experiences.
          </p>
          <div className="rounded-[12px] border border-obsidian/20 bg-bone-warm p-[9px]">
            <div className="relative h-[300px] w-full overflow-hidden rounded-[6px] bg-obsidian sm:h-[460px]">
              <Image
                src="/images/studio/hero-space.jpg"
                alt="Vighnova Studio monochrome architectural space bathed in sunlight through carved sandstone jaali screens and stepped baori geometry"
                fill
                priority
                sizes="(min-width: 1440px) 1280px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <OrnamentStrip />

      {/* Operating principles band */}
      <section
        aria-labelledby="principles-heading"
        className="relative overflow-hidden bg-obsidian text-bone"
      >
        <div className="jaali-field pointer-events-none absolute inset-y-0 left-0 w-[18%] max-w-[240px]" />
        <div className="container-page relative py-16 lg:py-[120px]">
          <div className="flex flex-col gap-8">
            <SectionLabel index="/ 02 ०२" label="Principles" tone="dark" />
            <h2 id="principles-heading" className="sr-only">
              Operating principles
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {studioPrinciples.map((principle) => (
                <article
                  key={principle.title}
                  className="flex flex-col gap-3 border-t border-bone/15 pt-[25px]"
                >
                  <h3 className="flex items-center justify-between gap-4 font-display text-[20px] font-bold leading-6 tracking-[-0.02em]">
                    <span>
                      {principle.index} / {principle.title}
                    </span>
                    <KolamStar className="size-3 shrink-0 text-bone" />
                  </h3>
                  <p className="max-w-[360px] text-[16px] leading-6 text-bone/80">
                    {principle.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OrnamentStrip />

      {/* The collective / leadership */}
      <section aria-labelledby="collective-heading" className="bg-bone py-16 lg:py-[120px]">
        <div className="container-page flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-4">
              <SectionLabel index="/ 03 ०३" label="The Collective" />
              <h2 id="collective-heading" className="type-headline-lg">
                Senior-led, always.
              </h2>
            </div>
            <SampleNote className="max-w-[320px]">
              Team profiles are sample content — replace with confirmed studio leadership.
            </SampleNote>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <article
                key={member.name}
                className="flex flex-col gap-4 rounded-[12px] border border-obsidian/15 bg-bone-warm p-[21px]"
              >
                <div className="mehrab-clip relative h-[288px] w-full overflow-hidden bg-obsidian">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 290px, 90vw"
                    className="object-contain grayscale"
                  />
                  <Image
                    src="/images/graphics/mehrab-thumb.svg"
                    alt=""
                    fill
                    unoptimized
                    className="pointer-events-none object-fill"
                  />
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[20px] font-bold leading-6 tracking-[-0.02em]">
                      {member.name}
                    </h3>
                    <p className="type-label text-obsidian/70">
                      {member.role.toUpperCase()}
                    </p>
                  </div>
                  <KolamStar className="mt-1 size-3 shrink-0 text-obsidian" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Client words strip */}
      <section
        aria-labelledby="client-words-heading"
        className="border-y border-obsidian/15 bg-bone-warm py-16 lg:py-[120px]"
      >
        <div className="container-page flex flex-col gap-8">
          <SectionLabel index="/ 04 ०४" label="Client Words" />
          <h2 id="client-words-heading" className="sr-only">
            Client words
          </h2>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
            {studioQuotes.map((item, index) => (
              <figure
                key={item.cite}
                className={
                  index === 0
                    ? "flex flex-col gap-6 lg:col-span-6 lg:border-r lg:border-obsidian/15 lg:pr-[49px]"
                    : "flex flex-col gap-6 lg:col-span-6 lg:pl-12"
                }
              >
                <blockquote className="text-[22px] leading-[1.3] tracking-[-0.015em] text-obsidian sm:text-[26px]">
                  {item.quote}
                </blockquote>
                <figcaption className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
                  <cite className="type-label not-italic text-obsidian">{item.cite}</cite>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Global partners & client strip */}
      <section aria-labelledby="trusted-heading" className="bg-bone py-16 lg:py-[120px]">
        <div className="container-page flex flex-col gap-6">
          <SectionLabel index="/ 05 ०५" label="Trusted By" />
          <h2 id="trusted-heading" className="sr-only">
            Clients we work with
          </h2>
          <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6 border-y border-obsidian/15 py-6">
            {trustedBy.map((client, index) => (
              <li key={client} className="flex items-center gap-8">
                <span className="font-display text-[20px] font-bold uppercase leading-6 tracking-[0.02em] text-obsidian">
                  {client}
                </span>
                {index < trustedBy.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="inline-block size-1.5 rotate-45 bg-vermilion"
                  />
                )}
              </li>
            ))}
          </ul>
          <p className="max-w-[720px] text-[16px] leading-6 text-slate-ink">
            Based in Indore, Madhya Pradesh — collaborating with teams across India, the Gulf,
            Europe and North America on brand, product and web engagements.
          </p>
        </div>
      </section>

      <FaqSection
        id="studio-faq"
        index="/ 06 ०६"
        label="Working with us"
        title="Working with Vighnova Studio."
        intro="How a studio in Indore, India works with founders and product teams across the world."
        faqs={studioPageFaqs}
        seeAllHref="/faq"
        seeAllLabel="Read all questions"
        className="pb-16 pt-0 lg:pb-[120px]"
      />

      <JsonLd
        data={[
          webPageSchema({
            path: "/studio",
            name: "Studio — Indian-Rooted Creative Technology Studio in Indore",
            description:
              "Vighnova Studio is a senior-led creative technology studio in Indore, India — 50% Indian architectural heritage, 50% Swiss editorial discipline.",
            type: "AboutPage",
          }),
          faqSchema(studioPageFaqs, "/studio"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Studio", path: "/studio" },
          ]),
        ]}
      />
      <Footer />
    </>
  );
}
