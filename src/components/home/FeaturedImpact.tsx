import Image from "next/image";
import Link from "next/link";
import { RangoliDivider } from "@/components/ui/RangoliDivider";

export function FeaturedImpact() {
  return (
    <section aria-labelledby="impact-heading" className="bg-bone">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left half — monumental fort-doorway arch bleeding flush to the left edge */}
        <div className="relative flex min-h-[420px] flex-col justify-between gap-16 overflow-hidden bg-obsidian p-6 md:p-12 lg:col-span-6">
          <Image
            src="/images/home/fort-doorway.jpg"
            alt="Monumental carved fort-doorway arch showcase in warm vermilion light"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover opacity-80"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-obsidian/50 via-transparent to-transparent"
          />
          <p className="relative self-start rounded-[6px] bg-obsidian/80 px-3 pb-[11px] pt-[15px] backdrop-blur-[4px]">
            <span className="type-label text-bone">Built for categories of tomorrow.</span>
          </p>
          <Link
            href="/work"
            className="relative inline-flex self-start items-center gap-2 rounded-full bg-bone px-5 py-[10px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-white"
          >
            Explore Case Studies
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* Right half — editorial impact statement bleeding flush to the right edge */}
        <div className="flex flex-col gap-6 border-obsidian/15 bg-bone-warm px-6 py-10 md:px-12 md:py-12 lg:col-span-6 lg:border-l lg:pl-[49px]">
          <div className="flex flex-col gap-4">
            <p className="type-label text-obsidian">/ 04 ०४ — Real-world impact</p>
            <h2
              id="impact-heading"
              className="font-display text-[36px] font-bold uppercase leading-[0.96] tracking-[-0.03em] sm:text-[48px] sm:leading-[46px]"
            >
              Design.
              <br />
              Systems.
              <br />
              <span className="text-slate">Growth.</span>
            </h2>
            <p className="max-w-[512px] text-[16px] leading-[27px] text-obsidian md:text-[18px]">
              We partner directly with ambitious founders and product leaders to turn complex
              ideas into category-defining brands and high-converting digital experiences.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <RangoliDivider />
            <Link
              href="/work"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-[6px] border border-obsidian px-[21px] py-[13px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-bone"
            >
              See selected work
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
