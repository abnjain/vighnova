import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/shared/JsonLd";
import { JaaliPanel } from "@/components/ui/JaaliPanel";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { SampleNote } from "@/components/ui/SampleNote";
import { getNextProject, getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { breadcrumbSchema, creativeWorkSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.title} Case Study — ${project.categories.join(", ")}`,
    description: project.summary,
    path: `/work/${project.slug}`,
    keywords: [
      `${project.title} case study`,
      ...project.categories.map((category) => `${category.toLowerCase()} case study`),
      "Vighnova Studio work",
    ],
  });
}

function anchorId(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);
  const { heroVisual, narrative, bento } = project;
  const serviceLinks = project.serviceSlugs
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));
  const isLandscape = heroVisual.width / heroVisual.height > 1.4;
  const anchors = [
    { index: narrative.sections[0]?.index ?? "01", label: "Challenge", id: "challenge" },
    { index: narrative.sections[1]?.index ?? "02", label: "Strategy", id: "strategy" },
    { index: narrative.sections[2]?.index ?? "03", label: "Results", id: "results" },
  ];

  return (
    <>
      {/* Full-bleed dark case study hero */}
      <section
        aria-labelledby="case-study-heading"
        className="relative overflow-hidden bg-obsidian text-bone"
      >
        <JaaliPanel side="left" />
        <JaaliPanel side="right" />
        <div className="container-page relative pb-12 pt-[100px] lg:pb-16 lg:pt-[112px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              className="type-label inline-flex items-center gap-2 text-bone/70 transition-colors duration-150 hover:text-bone"
            >
              <span aria-hidden="true">←</span> Back to work
            </Link>
            {project.isSample && (
              <SampleNote tone="dark">
                Sample case study — replace with verified client data.
              </SampleNote>
            )}
          </div>

          <h1
            id="case-study-heading"
            className="mt-6 max-w-[1024px] font-display text-[clamp(2.5rem,5.6vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]"
          >
            {project.headline}
          </h1>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-bone/15 pt-5 md:grid-cols-4">
            {project.meta.map((item, index) => (
              <div
                key={item.label}
                className={cn(
                  index > 0 && "md:border-l md:border-bone/15 md:pl-5",
                )}
              >
                <dt className="type-label text-bone/55">{item.label}</dt>
                <dd
                  className={cn(
                    "mt-1 text-[18px] leading-6",
                    item.accent ? "font-medium text-vermilion" : "text-bone",
                  )}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div
            className={cn(
              "mt-8 overflow-hidden rounded-[12px] border border-bone/15 bg-obsidian-surface",
              !isLandscape && "mx-auto max-w-[760px]",
            )}
          >
            <Image
              src={heroVisual.src}
              alt={heroVisual.alt}
              width={heroVisual.width}
              height={heroVisual.height}
              priority
              sizes="(min-width: 1440px) 1280px, 100vw"
              className={cn(
                "h-auto w-full",
                !isLandscape && "max-h-[560px] object-cover",
              )}
            />
          </div>
        </div>
      </section>

      <OrnamentStrip />

      {/* Editorial narrative */}
      <section className="bg-bone pb-14 pt-16 lg:pb-24 lg:pt-24">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav
              aria-label="Case study sections"
              className="sticky top-28 flex flex-col"
            >
              {anchors.map((anchor) => (
                <a
                  key={anchor.id}
                  href={`#${anchor.id}`}
                  className="type-label flex items-center justify-between border-t border-obsidian/15 py-4 text-obsidian transition-colors duration-150 last:border-b hover:text-vermilion"
                >
                  <span>
                    {anchor.index} — {anchor.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block size-1.5 rotate-45 bg-vermilion"
                  />
                </a>
              ))}
            </nav>
          </aside>

          <div className="flex flex-col gap-8 lg:col-span-8">
            <div id="challenge" className="flex scroll-mt-28 flex-col gap-5">
              <h2 className="max-w-[820px] font-display text-[clamp(1.9rem,3.4vw,2.25rem)] font-bold leading-[1.05] tracking-[-0.03em]">
                {narrative.challenge}
              </h2>
              <p className="type-body-lg max-w-[760px] text-obsidian/85">{project.intro}</p>
            </div>

            <blockquote className="max-w-[780px] border-l-2 border-vermilion pl-6 font-display text-[clamp(1.25rem,2.2vw,1.75rem)] font-bold leading-[1.25] tracking-[-0.02em]">
              &ldquo;{narrative.quote}&rdquo;
            </blockquote>

            {narrative.sections.map((section, index) => (
              <div
                key={section.title}
                id={anchorId(anchors[index]?.label ?? section.anchor)}
                className="flex scroll-mt-28 flex-col gap-3"
              >
                <h3 className="font-display text-[26px] font-bold leading-7 tracking-[-0.02em]">
                  {section.title}
                </h3>
                <p className="type-body-lg max-w-[760px] text-obsidian/85">{section.body}</p>
              </div>
            ))}

            {/* Project facts — entity-level detail for people and answer engines */}
            <div className="flex max-w-[780px] flex-col gap-4 rounded-[12px] border border-obsidian/15 bg-bone-warm p-6 md:p-8">
              <h2 className="type-title-lg">Project at a glance</h2>
              <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                <div className="border-t border-obsidian/15 pt-4">
                  <dt className="type-label text-obsidian/75">Industry</dt>
                  <dd className="mt-1.5 text-[16px] leading-6 text-obsidian">{project.industry}</dd>
                </div>
                <div className="border-t border-obsidian/15 pt-4">
                  <dt className="type-label text-obsidian/75">Capabilities</dt>
                  <dd className="mt-1.5 flex flex-col gap-1 text-[16px] leading-6">
                    {serviceLinks.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="underline decoration-obsidian/30 underline-offset-4 transition-colors duration-150 hover:text-vermilion"
                      >
                        {service.headline}
                      </Link>
                    ))}
                  </dd>
                </div>
                <div className="border-t border-obsidian/15 pt-4">
                  <dt className="type-label text-obsidian/75">Deliverables</dt>
                  <dd className="mt-1.5">
                    <ul className="flex flex-col gap-1.5 text-[16px] leading-6 text-obsidian">
                      {project.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 inline-block size-1.5 shrink-0 rotate-45 bg-vermilion"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="border-t border-obsidian/15 pt-4">
                  <dt className="type-label text-obsidian/75">Approach</dt>
                  <dd className="mt-1.5">
                    <ul className="flex flex-col gap-1.5 text-[16px] leading-6 text-obsidian">
                      {project.approach.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 inline-block size-1.5 shrink-0 rotate-45 bg-vermilion"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              {project.isSample && (
                <SampleNote>
                  Sample project facts — replace with verified client details before launch.
                </SampleNote>
              )}
            </div>
          </div>
        </div>
      </section>

      <OrnamentStrip />

      {/* Visual system bento grid */}
      <section
        aria-labelledby="visual-system-heading"
        className="bg-bone pb-16 pt-12 lg:pb-24 lg:pt-16"
      >
        <div className="container-page flex flex-col gap-8">
          <h2 id="visual-system-heading" className="sr-only">
            Visual system and design details
          </h2>
          <article className="grid gap-8 rounded-[12px] bg-obsidian p-6 text-bone md:p-8 lg:grid-cols-2 lg:items-center lg:p-10">
            <div className="flex flex-col gap-5">
              <p className="type-label flex items-center gap-2 text-bone/80">
                <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-vermilion" />
                {bento.showcase.eyebrow}
              </p>
              <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                {bento.showcase.title}
              </h3>
              <p className="type-body-lg text-bone/80">{bento.showcase.body}</p>
              <ul className="flex flex-wrap gap-2">
                {bento.showcase.pills.map((pill) => (
                  <li
                    key={pill}
                    className="type-label rounded-full border border-bone/20 px-4 py-2 text-bone"
                  >
                    {pill}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[686/307] overflow-hidden rounded-[12px] border border-bone/10 bg-obsidian-surface">
              <Image
                src={bento.showcase.image.src}
                alt={bento.showcase.image.alt}
                fill
                sizes="(min-width: 1024px) 600px, 92vw"
                className="object-cover"
              />
            </div>
          </article>

          <div className="grid gap-8 lg:grid-cols-12">
            <article className="flex flex-col gap-6 rounded-[12px] border border-obsidian/15 bg-bone-warm p-6 md:p-8 lg:col-span-6">
              <p className="type-label text-obsidian">{bento.system.label}</p>
              <ul className="grid grid-cols-3 gap-3 sm:gap-4">
                {bento.system.swatches.map((swatch) => (
                  <li
                    key={swatch.name}
                    style={{ backgroundColor: swatch.hex }}
                    className={cn(
                      "flex h-[120px] flex-col justify-between rounded-[8px] border p-4 sm:h-[136px]",
                      swatch.dark
                        ? "border-obsidian text-bone"
                        : "border-obsidian/10 text-obsidian",
                    )}
                  >
                    <span className="type-label">{swatch.name}</span>
                    <span className="font-mono text-[12px] tracking-[0.08em]">{swatch.hex}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[16px] leading-6 text-obsidian/80">{bento.system.note}</p>
            </article>

            <article className="flex items-center justify-center overflow-hidden rounded-[12px] bg-obsidian p-6 md:p-8 lg:col-span-6">
              <div className="mehrab-clip w-full max-w-[400px] border border-bone/10 bg-obsidian-surface px-5 pb-5 pt-12">
                <div className="rounded-[12px] border border-bone/15 bg-obsidian/70 p-5 text-bone">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-[20px] font-bold leading-6 tracking-[-0.02em]">
                      {project.title}
                    </span>
                    <span className="type-label rounded-full border border-bone/20 px-3 py-1 text-bone/80">
                      {bento.showcase.pills[2] ?? "Ready"}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {bento.showcase.pills.slice(0, 2).map((pill) => (
                      <div
                        key={pill}
                        className="rounded-[8px] border border-bone/10 px-3 py-3"
                      >
                        <span className="block text-[15px] font-medium leading-5 text-bone">
                          {pill}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-[8px] border border-bone/10 px-4 py-3">
                    <span className="text-[15px] text-bone">{bento.showcase.eyebrow}</span>
                    <span
                      aria-hidden="true"
                      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-vermilion text-[13px] text-obsidian"
                    >
                      →
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Next project band */}
      <section
        aria-label="Next case study"
        className="relative overflow-hidden bg-obsidian py-16 text-bone lg:py-24"
      >
        <JaaliPanel side="left" />
        <JaaliPanel side="right" />
        <div className="container-page relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="type-label flex items-center gap-2 text-bone/70">
              <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
              Next case study — {next.year}
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,3rem)] font-bold uppercase leading-none tracking-[-0.03em]">
              {next.title}
            </h2>
          </div>
          <Link
            href={`/work/${next.slug}`}
            aria-label={`View the next case study: ${next.title}`}
            className="inline-flex size-16 shrink-0 items-center justify-center rounded-full border border-bone/40 text-[20px] transition-colors duration-150 hover:bg-bone hover:text-obsidian"
          >
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <OrnamentStrip />

      <JsonLd
        data={[
          creativeWorkSchema(project),
          webPageSchema({
            path: `/work/${project.slug}`,
            name: `${project.title} Case Study — Vighnova Studio`,
            description: project.summary,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.title, path: `/work/${project.slug}` },
          ]),
        ]}
      />
      <Footer />
    </>
  );
}
