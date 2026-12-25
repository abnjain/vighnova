import Link from "next/link";
import type { Faq } from "@/types";
import { RangoliDivider } from "@/components/ui/RangoliDivider";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Answer-oriented FAQ block. Answers are always rendered as visible, crawlable
 * text (no accordion hiding) so people, search engines and answer engines read
 * the same content as FAQPage structured data.
 */
export function FaqSection({
  index,
  label = "Questions",
  title,
  intro,
  faqs,
  seeAllHref,
  seeAllLabel = "See all questions",
  id,
  className,
}: {
  index: string;
  label?: string;
  title: string;
  intro?: string;
  faqs: Faq[];
  seeAllHref?: string;
  seeAllLabel?: string;
  id?: string;
  className?: string;
}) {
  const headingId = `${id ?? slugify(title)}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn("bg-bone", className)}>
      <div className="container-page">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <SectionLabel index={index} label={label} />
            <h2 id={headingId} className="type-headline-lg text-obsidian">
              {title}
            </h2>
            {intro && (
              <p className="max-w-[620px] text-[16px] leading-6 text-slate-ink">{intro}</p>
            )}
            <RangoliDivider className="w-[160px]" />
          </div>

          <div className="grid grid-cols-1 gap-x-16 lg:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question} className="flex flex-col gap-2 border-t border-obsidian/15 py-6">
                <h3 className="font-display text-[20px] font-bold leading-6 tracking-[-0.02em] text-obsidian sm:text-[22px] sm:leading-7">
                  {faq.question}
                </h3>
                <p className="max-w-[560px] text-[16px] leading-6 text-obsidian/85">{faq.answer}</p>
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

          {seeAllHref && (
            <div>
              <Link
                href={seeAllHref}
                className="inline-flex items-center gap-2 rounded-[6px] border border-obsidian px-[21px] py-[13px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-bone"
              >
                {seeAllLabel}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
