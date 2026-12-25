import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";
import { KolamStar } from "@/components/ui/KolamStar";
import { cn } from "@/lib/utils";

export function WorkCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const isWide = index % 4 === 0 || index % 4 === 3;

  return (
    <article
      className={cn(
        "group flex flex-col rounded-[12px] border border-obsidian/15 bg-bone-warm p-[25px]",
        isWide ? "gap-6 lg:col-span-7" : "gap-[42px] lg:col-span-5",
      )}
    >
      {project.cardStyle === "arch" ? (
        <Link
          href={`/work/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="mehrab-clip relative block h-[300px] w-full overflow-hidden bg-bone sm:h-[384px]"
        >
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 480px, 90vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <Image
            src="/images/graphics/mehrab-thumb.svg"
            alt=""
            fill
            unoptimized
            className="pointer-events-none object-fill"
          />
        </Link>
      ) : (
        <Link
          href={`/work/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block rounded-[12px] border border-obsidian/20 bg-bone p-2"
        >
          <span className="relative block h-[300px] w-full overflow-hidden rounded-[6px] bg-obsidian sm:h-[384px]">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 660px, 90vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </span>
        </Link>
      )}

      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="type-label text-obsidian/70">
            [ {project.tags.join(" • ")} ]
          </p>
          <h2 className="font-display text-[28px] font-bold leading-8 tracking-[-0.03em] sm:text-[36px] sm:leading-9">
            <Link
              href={`/work/${project.slug}`}
              className="transition-colors duration-150 hover:text-vermilion"
            >
              {project.title}
            </Link>
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <KolamStar className="size-3 text-obsidian" />
          <Link
            href={`/work/${project.slug}`}
            aria-label={`View the ${project.title} case study`}
            className="inline-flex size-10 items-center justify-center rounded-full border border-obsidian text-[15px] transition-colors duration-150 hover:bg-obsidian hover:text-bone"
          >
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
