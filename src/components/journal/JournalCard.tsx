import Image from "next/image";
import Link from "next/link";
import type { JournalPost } from "@/types";
import { getAuthor } from "@/content/authors";
import { KolamStar } from "@/components/ui/KolamStar";
import { cn, formatCardDate, formatReadTime, toDevanagari } from "@/lib/utils";

export function JournalCard({
  post,
  index,
  headingLevel = 3,
}: {
  post: JournalPost;
  index: number;
  headingLevel?: 2 | 3;
}) {
  const number = toDevanagari(index + 1);
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const headingClass = headingLevel === 2 ? "text-[26px] sm:text-[28px]" : "text-[26px]";
  return (
    <article className="flex flex-col gap-6 rounded-[12px] border border-obsidian/15 bg-bone-warm p-[25px]">
      <div className="flex items-center justify-between">
        <p className="type-label flex items-center gap-2.5 text-obsidian">
          <span>{number}</span>
          <span aria-hidden="true" className="inline-block size-1 rounded-full bg-obsidian/35" />
          <span>{post.category}</span>
        </p>
        <KolamStar className="size-3 text-obsidian" />
      </div>

      <Link
        href={`/journal/${post.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="mehrab-clip relative block h-[224px] w-full overflow-hidden bg-bone"
      >
        <Image
          src={post.cover}
          alt={post.coverAlt}
          fill
          sizes="(min-width: 1024px) 360px, 90vw"
          className="object-cover"
        />
        <Image
          src="/images/graphics/mehrab-thumb.svg"
          alt=""
          fill
          unoptimized
          className="pointer-events-none object-fill"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-3">
        <p className="type-label text-slate-ink">
          {formatReadTime(post.readMinutes)} • {formatCardDate(post.date)}
        </p>
        <Heading
          className={cn(
            "font-display font-bold leading-[1.12] tracking-[-0.02em]",
            headingClass,
          )}
        >
          <Link
            href={`/journal/${post.slug}`}
            className="transition-colors duration-150 hover:text-vermilion"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="line-clamp-2 text-[16px] leading-6 text-obsidian/80">{post.excerpt}</p>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-obsidian/10 pt-[17px]">
        <p className="type-label flex items-center gap-2 text-obsidian">
          <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
          {getAuthor(post.authorSlug).name.toUpperCase()}
        </p>
        <Link
          href={`/journal/${post.slug}`}
          aria-label={`Read article: ${post.title}`}
          className="inline-flex size-9 items-center justify-center rounded-full border border-obsidian text-[15px] transition-colors duration-150 hover:bg-obsidian hover:text-bone"
        >
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
