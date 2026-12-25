import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DefinitionList } from "@/components/shared/DefinitionList";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { KolamStar } from "@/components/ui/KolamStar";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { RangoliDivider } from "@/components/ui/RangoliDivider";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { JournalCard } from "@/components/journal/JournalCard";
import { WorkCard } from "@/components/work/WorkCard";
import { getDefinitionsForService } from "@/content/definitions";
import { serviceFaqs } from "@/content/faqs";
import { journalPosts } from "@/content/journal";
import { getProject } from "@/content/projects";
import { getService, services } from "@/content/services";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    keywords: [...service.capabilities, `${service.name} Indore`, `${service.name} India`],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related
    .map((projectSlug) => getProject(projectSlug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  const terms = getDefinitionsForService(service.slug);
  const faqs = serviceFaqs[service.slug] ?? [];
  const relatedEssays = journalPosts.filter((post) => post.relatedService === service.slug);

  const devanagariIndex = service.index === "01" ? "०१" : service.index === "02" ? "०२" : "०३";

  return (
    <>
      <section
        aria-labelledby="service-heading"
        className="bg-bone pb-14 pt-[100px] lg:pb-20 lg:pt-[124px]"
      >
        <div className="container-page flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionLabel index={`/ ${devanagariIndex} ${service.index}`} label="Capabilities" />
            <Link
              href="/services"
              className="type-label inline-flex items-center gap-2 text-obsidian/70 transition-colors duration-150 hover:text-obsidian"
            >
              <span aria-hidden="true">←</span> All services
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <h1
              id="service-heading"
              className="font-display text-[clamp(2.5rem,5.4vw,4.25rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] lg:col-span-8"
            >
              {service.headline}
            </h1>
            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
              <p className="max-w-[340px] text-[18px] leading-[27px] text-obsidian/85 lg:text-right">
                {service.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-vermilion px-6 py-3 text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-[#c7431f]"
            >
              Start a Project →
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-[6px] border border-obsidian px-[21px] py-[13px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-bone"
            >
              See selected work →
            </Link>
            <span className="type-label text-slate-ink">{service.engagement}</span>
          </div>
        </div>
      </section>

      <section className="bg-bone pb-16 lg:pb-24">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <h2 className="font-display text-[28px] font-bold leading-8 tracking-[-0.03em] sm:text-[36px] sm:leading-9">
              What&apos;s included
            </h2>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-0 border-t border-obsidian/15 sm:grid-cols-2">
              {service.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 border-b border-obsidian/15 py-4 text-[16px] leading-6 text-obsidian"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block size-1.5 shrink-0 rotate-45 bg-vermilion"
                  />
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          <aside className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-4 rounded-[12px] border border-obsidian/15 bg-bone-warm p-6 md:p-8">
              <p className="type-label flex items-center justify-between text-obsidian">
                Deliverables
                <KolamStar className="size-3 text-obsidian" />
              </p>
              <ul className="flex flex-col gap-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-baseline gap-3 text-[16px] leading-6">
                    <span aria-hidden="true" className="type-label text-obsidian">
                      →
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 rounded-[12px] bg-obsidian p-6 text-bone md:p-8">
              <p className="type-label text-bone/70">How it runs</p>
              <ol className="flex flex-col gap-3">
                {service.process.map((step, index) => (
                  <li key={step} className="flex items-baseline gap-3 text-[16px] leading-6">
                    <span className="type-label text-vermilion">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <>
          <OrnamentStrip />
          <section
            aria-labelledby="related-work-heading"
            className="bg-bone pb-16 pt-12 lg:pb-24 lg:pt-16"
          >
            <div className="container-page flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <SectionLabel index="/ ०४" label="Related work" />
                <h2
                  id="related-work-heading"
                  className="type-headline-lg text-obsidian"
                >
                  Proof in execution.
                </h2>
                <RangoliDivider className="w-[160px]" />
              </div>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {related.map((project, index) => (
                  <WorkCard key={project.slug} project={project} index={index} />
                ))}
              </div>
              <div>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-[6px] border border-obsidian px-[21px] py-[13px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-bone"
                >
                  View all case studies →
                </Link>
              </div>
            </div>
          </section>
        </>
      )}

      {terms.length > 0 && (
        <div className="pb-16 lg:pb-24">
          <DefinitionList
            terms={terms}
            index="/ ०५"
            label="Concepts, defined"
            title={`${service.name} concepts, defined`}
          />
        </div>
      )}

      {relatedEssays.length > 0 && (
        <>
          <OrnamentStrip />
          <section
            aria-labelledby="service-essays-heading"
            className="bg-bone pb-16 pt-12 lg:pb-24 lg:pt-16"
          >
            <div className="container-page flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <SectionLabel index="/ ०६" label="From the journal" />
                <h2 id="service-essays-heading" className="type-headline-lg text-obsidian">
                  Notes on craft.
                </h2>
                <RangoliDivider className="w-[160px]" />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedEssays.map((post, index) => (
                  <JournalCard key={post.slug} post={post} index={index} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {faqs.length > 0 && (
        <FaqSection
          id="service-faq"
          index="/ ०७"
          label="Questions"
          title={`${service.name} — common questions`}
          faqs={faqs}
          seeAllHref="/faq"
          seeAllLabel="Read all questions"
          className="pb-16 pt-4 lg:pb-[120px]"
        />
      )}

      <JsonLd
        data={[
          serviceSchema(service),
          webPageSchema({
            path: `/services/${service.slug}`,
            name: service.seoTitle,
            description: service.seoDescription,
          }),
          ...(faqs.length > 0 ? [faqSchema(faqs, `/services/${service.slug}`)] : []),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <Footer />
    </>
  );
}
