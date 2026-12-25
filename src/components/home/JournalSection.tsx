import Link from "next/link";
import { journalPosts } from "@/content/journal";
import { JournalCard } from "@/components/journal/JournalCard";
import { RangoliDivider } from "@/components/ui/RangoliDivider";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function JournalSection() {
  return (
    <section aria-labelledby="journal-heading" className="bg-bone">
      <div className="container-page">
        <div className="flex flex-col gap-10 pb-12 pt-4 lg:pb-16">
          <div className="flex flex-col gap-6 border-b border-obsidian/10 pb-[29px] lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-4">
              <SectionLabel index="/ ०६" label="Journal — लेख" />
              <h2 id="journal-heading" className="type-headline-lg text-obsidian">
                Notes on craft.
              </h2>
              <RangoliDivider className="w-[160px]" />
            </div>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <span className="type-label flex items-center gap-2 rounded-full border border-obsidian/10 bg-bone-warm px-[15px] py-[7px] text-obsidian">
                <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-sage" />
                Dispatches from Indore
              </span>
              <Link
                href="/journal"
                className="group inline-flex items-center gap-2 rounded-[6px] border border-obsidian px-[17px] py-[9px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-bone"
              >
                Read all articles
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {journalPosts.map((post, index) => (
              <JournalCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
