import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/shared/JsonLd";
import { KolamStar } from "@/components/ui/KolamStar";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getAuthor } from "@/content/authors";
import { getJournalPost, getNextPost, journalPosts } from "@/content/journal";
import { getService } from "@/content/services";
import { articleSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { formatCardDate, formatLongDate, formatReadTime, toDevanagari } from "@/lib/utils";

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return {};
  const author = getAuthor(post.authorSlug);
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/journal/${post.slug}`,
    keywords: [
      post.category,
      "Vighnova Studio journal",
      "brand design India",
      "creative technology",
    ],
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.dateModified,
    authors: [author.name],
  });
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  const author = getAuthor(post.authorSlug);
  const relatedService = post.relatedService ? getService(post.relatedService) : undefined;
  const postIndex = journalPosts.findIndex((item) => item.slug === post.slug);
  const next = getNextPost(post.slug);
  const other = journalPosts[(postIndex + 2) % journalPosts.length];
  const continuePosts = [next, other];

  return (
    <>
      {/* Article hero header */}
      <article>
        <header className="bg-bone pb-10 pt-[100px] lg:pt-[112px]">
          <div className="container-page flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-obsidian/10 pb-[25px]">
              <Link
                href="/journal"
                className="type-label inline-flex items-center gap-2 text-obsidian transition-colors duration-150 hover:text-vermilion"
              >
                <span aria-hidden="true">←</span> Back to journal
              </Link>
              <p className="type-label flex flex-wrap items-center gap-2.5 text-obsidian">
                <span>{toDevanagari(postIndex + 1)}</span>
                <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
                <span>{post.category}</span>
                <span aria-hidden="true" className="text-obsidian/50">
                  •
                </span>
                <span>
                  {formatReadTime(post.readMinutes)} — {formatCardDate(post.date)}
                </span>
              </p>
            </div>

            <div className="flex max-w-[896px] flex-col gap-6">
              <h1 className="font-display text-[clamp(2.25rem,5.4vw,4.5rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.03em]">
                {post.title}
              </h1>
              <p className="max-w-[672px] text-[18px] leading-[27px] text-obsidian/85">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-4">
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-full border border-obsidian/20 bg-bone-warm">
                    {author.avatar ? (
                      <Image
                        src={author.avatar}
                        alt={`Portrait of ${author.name}`}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="flex size-full items-center justify-center font-display text-[18px] font-bold text-obsidian">
                        {author.name.charAt(0)}
                      </span>
                    )}
                  </span>
                  <div className="flex flex-col gap-1">
                    <p className="text-[15px] font-medium leading-5">{author.name}</p>
                    <p className="type-label text-obsidian/70">{author.role.toUpperCase()}</p>
                  </div>
                </div>
                <p className="type-label flex items-center gap-2 text-obsidian">
                  <KolamStar className="size-3 text-obsidian" />
                  Essay {toDevanagari(postIndex + 1)} / {toDevanagari(journalPosts.length)}
                </p>
              </div>
            </div>
          </div>
        </header>

        <OrnamentStrip />

        {/* Hero visual band */}
        <div className="relative overflow-hidden bg-obsidian">
          <div className="jaali-field pointer-events-none absolute inset-y-0 left-0 w-[22%] max-w-[260px]" />
          <div className="jaali-field-right pointer-events-none absolute inset-y-0 right-0 w-[22%] max-w-[260px]" />
          <div className="container-page relative py-8 lg:py-12">
            <figure className="mx-auto flex max-w-[896px] flex-col gap-4">
              <div className="relative aspect-[1200/896] w-full overflow-hidden rounded-[12px] border border-bone/10 bg-obsidian-surface">
                <Image
                  src={post.heroImage}
                  alt={post.heroImageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-center gap-3">
                <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
                <span className="type-label text-center text-bone/80">{post.heroCaption}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Editorial reading body */}
        <div className="bg-bone py-14 lg:py-[96px]">
          <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28 flex flex-col gap-6 border-r border-obsidian/10 pr-[25px]">
                <p className="type-label text-obsidian">In this essay — अनुक्रमणिका</p>
                <nav aria-label="Essay sections" className="flex flex-col gap-1">
                  {post.sections.map((section, index) => (
                    <a
                      key={section.index}
                      href={`#essay-${section.index}`}
                      className="group flex items-center gap-4 py-1.5 text-[15px] leading-6 text-obsidian/80 transition-colors duration-150 hover:text-obsidian"
                    >
                      <span
                        aria-hidden="true"
                        className={
                          index === 0
                            ? "inline-block size-1.5 rotate-45 bg-vermilion"
                            : "inline-block size-1.5 rotate-45 border border-obsidian/40"
                        }
                      />
                      <span>
                        {section.index} {section.heading}
                      </span>
                    </a>
                  ))}
                </nav>
                <div className="border-t border-obsidian/10 pt-4">
                  <p className="type-label text-obsidian/75">Published</p>
                  <p className="mt-1 text-[15px] text-obsidian">{formatLongDate(post.date)}</p>
                  {post.dateModified !== post.date && (
                    <>
                      <p className="type-label mt-3 text-obsidian/75">Updated</p>
                      <p className="mt-1 text-[15px] text-obsidian">
                        {formatLongDate(post.dateModified)}
                      </p>
                    </>
                  )}
                </div>
                <div className="border-t border-obsidian/10 pt-4">
                  <p className="type-label text-obsidian/75">Written by</p>
                  <p className="mt-1 text-[15px] text-obsidian">{author.name}</p>
                  <p className="mt-1 text-[13px] leading-5 text-slate-ink">{author.bio}</p>
                </div>
              </div>
            </aside>

            <div className="flex flex-col gap-8 lg:col-span-7 lg:col-start-4">
              <p className="max-w-[700px] text-[18px] leading-[1.65] text-obsidian/90">
                {post.intro}
              </p>

              {post.sections.map((section, index) => (
                <section
                  key={section.index}
                  id={`essay-${section.index}`}
                  className="flex scroll-mt-28 flex-col gap-4 pt-2"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="type-label text-obsidian">{section.index}</span>
                    <h2 className="font-display text-[24px] font-bold uppercase leading-7 tracking-[-0.02em] sm:text-[28px] sm:leading-8">
                      {section.heading}
                    </h2>
                  </div>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className="max-w-[700px] text-[18px] leading-[1.65] text-obsidian/90"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.quote && (
                    <blockquote className="mt-2 flex max-w-[700px] flex-col gap-3 rounded-[12px] border-l-4 border-vermilion bg-bone-warm px-8 py-7">
                      <p className="font-display text-[22px] font-bold leading-[1.25] tracking-[-0.02em] sm:text-[26px]">
                        {section.quote.text}
                      </p>
                      <cite className="type-label not-italic text-obsidian/70">
                        {section.quote.attribution}
                      </cite>
                    </blockquote>
                  )}
                  {index === 1 && (
                    <div aria-hidden="true" className="flex items-center gap-4 py-2">
                      <span className="h-px flex-1 bg-obsidian/15" />
                      <KolamStar className="size-3.5 text-obsidian" />
                      <span className="h-px flex-1 bg-obsidian/15" />
                    </div>
                  )}
                </section>
              ))}

              {relatedService && (
                <aside className="flex max-w-[700px] flex-col gap-3 rounded-[12px] border border-obsidian/15 bg-bone-warm p-6 md:p-8">
                  <p className="type-label text-obsidian/75">Related capability</p>
                  <h2 className="font-display text-[22px] font-bold leading-7 tracking-[-0.02em]">
                    {relatedService.headline}
                  </h2>
                  <p className="text-[16px] leading-6 text-obsidian/85">{relatedService.summary}</p>
                  <Link
                    href={`/services/${relatedService.slug}`}
                    className="type-label mt-1 inline-flex items-center gap-2 text-obsidian transition-colors duration-150 hover:text-vermilion"
                  >
                    Explore {relatedService.name}
                    <span aria-hidden="true">→</span>
                  </Link>
                </aside>
              )}

              {post.references && post.references.length > 0 && (
                <aside
                  aria-labelledby="sources-heading"
                  className="flex max-w-[700px] flex-col gap-3 border-t border-obsidian/15 pt-6"
                >
                  <h2 id="sources-heading" className="type-label text-obsidian/75">
                    Sources &amp; further reading
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {post.references.map((reference) => (
                      <li key={reference.href} className="flex flex-col gap-1">
                        <a
                          href={reference.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-2 text-[16px] leading-6 text-obsidian underline decoration-obsidian/30 underline-offset-4 transition-colors duration-150 hover:text-vermilion"
                        >
                          <span aria-hidden="true" className="mt-0.5 shrink-0">
                            ↗
                          </span>
                          {reference.label}
                        </a>
                        {reference.note && (
                          <span className="text-[14px] leading-5 text-slate-ink">{reference.note}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[13px] leading-5 text-slate-ink">
                    External sources are cited for context. Opinions expressed in this essay are the
                    author’s own.
                  </p>
                </aside>
              )}
            </div>

            <div className="hidden lg:col-span-2 lg:flex lg:justify-end">
              <p className="type-label sticky top-28 h-fit text-obsidian/75">
                {toDevanagari(postIndex + 1)} / {toDevanagari(journalPosts.length)}
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Continue reading */}
      <section
        aria-labelledby="continue-heading"
        className="border-t border-obsidian/10 bg-bone pb-16 pt-6 lg:pb-[120px]"
      >
        <div className="container-page flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <SectionLabel index="/ ०२" label="Continue reading" />
            </div>
            <Link
              href="/journal"
              className="type-label text-obsidian transition-colors duration-150 hover:text-vermilion"
            >
              View all essays →
            </Link>
          </div>
          <h2 id="continue-heading" className="sr-only">
            Continue reading
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {continuePosts.map((item, index) => (
              <Link
                key={item.slug}
                href={`/journal/${item.slug}`}
                className="group flex items-center gap-6 rounded-[12px] border border-obsidian/15 bg-bone-warm p-6 transition-colors duration-150 hover:border-obsidian/40"
              >
                <span className="relative size-[96px] shrink-0 overflow-hidden rounded-[8px] bg-bone sm:size-[112px]">
                  <Image
                    src={item.cover}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className="flex items-center justify-between gap-2">
                    <span className="type-label text-obsidian/70">
                      {toDevanagari(index + 2)} — {item.category}
                    </span>
                    <span className="type-label text-obsidian/75">
                      {formatReadTime(item.readMinutes).split(" ")[0]} MIN
                    </span>
                  </span>
                  <span className="font-display text-[20px] font-bold leading-6 tracking-[-0.02em] transition-colors duration-150 group-hover:text-vermilion sm:text-[22px]">
                    {item.title}
                  </span>
                  <span className="type-label text-obsidian/75">
                    {getAuthor(item.authorSlug).name.toUpperCase()}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-obsidian text-[15px] transition-colors duration-150 group-hover:bg-obsidian group-hover:text-bone"
                >
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <OrnamentStrip />

      <JsonLd
        data={[
          articleSchema(post),
          webPageSchema({
            path: `/journal/${post.slug}`,
            name: post.title,
            description: post.excerpt,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/journal" },
            { name: post.title, path: `/journal/${post.slug}` },
          ]),
        ]}
      />
      <Footer />
    </>
  );
}
