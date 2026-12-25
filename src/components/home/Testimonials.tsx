"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { testimonials } from "@/content/testimonials";
import { KolamStar } from "@/components/ui/KolamStar";
import { RangoliDivider } from "@/components/ui/RangoliDivider";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="testimonials-heading" className="bg-bone">
      <div className="container-page">
        <div className="flex flex-col gap-10 pb-12 pt-12 lg:pb-16 lg:pt-16">
          {/* Section header row */}
          <div className="flex flex-col gap-6 border-b border-obsidian/10 pb-[29px] lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-4">
              <SectionLabel index="/ ०५" label="Client voices — संवाद" />
              <h2 id="testimonials-heading" className="type-headline-lg text-obsidian">
                Voices of trust.
              </h2>
              <RangoliDivider className="w-[160px]" />
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <span className="type-label flex items-center gap-2 rounded-full border border-obsidian/10 bg-bone-warm px-[15px] py-[7px] text-obsidian">
                <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-sage" />
                Sample founder stories
              </span>
              <p className="max-w-[320px] text-[14px] leading-5 text-slate-ink lg:text-right">
                Direct reflections from founders we partnered with from zero to launch. Replace
                with verified, approved client stories before launch.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left — 7 cols featured Matte Obsidian card */}
            <div className="flex flex-col gap-6 rounded-[12px] bg-obsidian p-5 text-bone sm:p-8 lg:col-span-7">
              {/* All three story panels stay in the DOM (hidden when inactive) so the
                  full quotes and attributions remain crawlable HTML. */}
              {testimonials.map((story, index) => (
                <div
                  key={story.index}
                  id={`story-panel-${index}`}
                  role="tabpanel"
                  aria-labelledby={`story-tab-${index}`}
                  hidden={index !== active}
                  className="flex flex-col gap-6"
                >
                  {/* Story top bar */}
                  <div className="flex items-center justify-between gap-3">
                    <p className="type-label flex items-center gap-3 text-bone">
                      <span>{story.index}</span>
                      <span aria-hidden="true" className="inline-block size-1 rounded-full bg-bone/40" />
                      <span>{story.client}</span>
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="type-label rounded-full border border-bone/20 px-[13px] py-[5px] text-bone">
                        {story.metric}
                      </span>
                      <KolamStar className="size-[13px] text-bone" />
                    </div>
                  </div>

                  {/* Arch-framed video still */}
                  <Link
                    href={`/work/${story.caseStudySlug}`}
                    aria-label={`Read the ${story.client} case study`}
                    className="mehrab-clip group relative block aspect-[16/10] w-full overflow-hidden bg-obsidian-surface"
                  >
                    <Image
                      src={story.featuredImage}
                      alt={story.featuredImageAlt}
                      fill
                      sizes="(min-width: 1024px) 700px, 92vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/10"
                    />
                    <Image
                      src="/images/graphics/mehrab-frame.svg"
                      alt=""
                      fill
                      unoptimized
                      className="pointer-events-none object-fill"
                    />
                    <span className="absolute left-1/2 top-1/2 flex size-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bone/25 bg-obsidian/35 backdrop-blur-sm transition-transform duration-150 group-hover:scale-105 sm:size-20">
                      <span className="flex size-[44px] items-center justify-center rounded-full bg-vermilion sm:size-[52px]">
                        <svg viewBox="0 0 16 18" className="ml-1 h-[18px] w-4" fill="none" aria-hidden="true">
                          <path d="M1.5 1.5L14.5 9L1.5 16.5V1.5Z" fill="#121214" />
                        </svg>
                      </span>
                    </span>
                    <span className="absolute inset-x-6 bottom-4 flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-bone/20"
                      >
                        <span className="absolute inset-y-0 left-0 w-[38%] rounded-full bg-vermilion" />
                      </span>
                      <span className="font-mono text-[12px] leading-[14px] tracking-[0.08em] text-bone">
                        {story.duration}
                      </span>
                    </span>
                  </Link>

                  {/* Quote + attribution */}
                  <figure className="flex flex-col gap-4">
                    <blockquote className="text-[20px] leading-[1.35] tracking-[-0.01em] text-bone sm:text-[24px]">
                      &ldquo;{story.quote}&rdquo;
                    </blockquote>
                    <figcaption className="flex flex-col gap-4 border-t border-bone/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 inline-block size-1.5 shrink-0 rotate-45 bg-vermilion"
                        />
                        <div>
                          <p className="text-[15px] font-medium leading-5 text-bone">{story.author}</p>
                          <p className="type-label mt-1 text-bone/70">{story.role}</p>
                        </div>
                      </div>
                      <Link
                        href={`/work/${story.caseStudySlug}`}
                        className="type-label inline-flex items-center gap-2 self-start rounded-full border border-bone/25 px-[17px] py-[9px] text-bone transition-colors duration-150 hover:bg-bone hover:text-obsidian sm:self-auto"
                      >
                        Case study
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </figcaption>
                  </figure>
                </div>
              ))}

              {/* Story selector cards */}
              <div className="flex flex-col gap-3" role="tablist" aria-label="Client stories">
                {testimonials.map((item, index) => {
                  const selected = index === active;
                  return (
                    <button
                      key={item.index}
                      type="button"
                      role="tab"
                      id={`story-tab-${index}`}
                      aria-selected={selected}
                      aria-controls={`story-panel-${index}`}
                      onClick={() => setActive(index)}
                      className={cn(
                        "flex items-center gap-5 rounded-[12px] border p-[17px] text-left text-obsidian transition-all duration-150 sm:p-[21px]",
                        selected
                          ? "border-obsidian bg-bone-warm"
                          : "border-bone/15 bg-bone-warm/80 hover:bg-bone-warm",
                      )}
                    >
                      <span className="relative size-[72px] shrink-0 overflow-hidden rounded-[8px] bg-bone sm:size-[96px]">
                        <Image
                          src={item.thumbnail}
                          alt={item.thumbnailAlt}
                          fill
                          unoptimized={item.thumbnail.endsWith(".svg")}
                          sizes="96px"
                          className="object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span
                            className={cn(
                              "flex size-7 items-center justify-center rounded-full",
                              selected
                                ? "bg-vermilion text-obsidian"
                                : "border border-obsidian/25 bg-bone text-obsidian",
                            )}
                          >
                            <svg viewBox="0 0 10 12" className="ml-[2px] h-3 w-2.5" fill="none" aria-hidden="true">
                              <path d="M1 1L9 6L1 11V1Z" fill="currentColor" />
                            </svg>
                          </span>
                        </span>
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="type-label">
                            {item.index} — {selected ? "Playing" : item.category}
                          </span>
                          <KolamStar className="size-3 text-obsidian" />
                        </span>
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-[20px] font-bold leading-6 tracking-[-0.02em]">
                            {item.client}
                          </span>
                          <span className="font-mono text-[12px] tracking-[0.08em] text-obsidian/75">
                            {item.duration.split(" / ")[0]}
                          </span>
                        </span>
                        <span className="line-clamp-2 text-[14px] leading-5 text-obsidian/75">
                          &ldquo;{item.shortQuote}&rdquo;
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom kolam divider + explore link */}
              <div className="flex flex-col gap-4 pt-1">
                <RangoliDivider tone="dark" />
                <div className="flex items-center justify-between gap-4">
                  <p className="type-label text-bone/70">०३ / ०३ recorded stories</p>
                  <Link
                    href="/work"
                    className="type-label inline-flex items-center gap-2 text-bone transition-colors duration-150 hover:text-vermilion"
                  >
                    Explore all work
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right — quiet editorial margin with the studio promise */}
            <aside className="hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-end lg:pl-6">
              <p className="font-display text-[32px] font-bold uppercase leading-9 tracking-[-0.03em] text-obsidian">
                Proof over
                <br />
                promises.
              </p>
              <p className="mt-4 max-w-[380px] text-[16px] leading-6 text-slate-ink">
                Every engagement is measured against commercial outcomes — conversion, clarity
                and craft. Sample founder stories are shown here until approved client stories
                are published alongside each full case study.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
                <Link
                  href="/work"
                  className="type-label text-obsidian transition-colors duration-150 hover:text-vermilion"
                >
                  See all case studies →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
