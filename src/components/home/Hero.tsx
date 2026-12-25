import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { OrnamentStrip } from "@/components/ui/OrnamentStrip";

const dockCards = [
  {
    index: "०१",
    label: "Identity",
    icon: "/images/graphics/icon-identity.svg",
    cta: "Explore Branding",
    href: "/services/brand-identity",
    ariaLabel: "Explore Vighnova brand identity services",
  },
  {
    index: "०२",
    label: "Product",
    icon: "/images/graphics/icon-product.svg",
    cta: "View UI/UX Work",
    href: "/work",
    ariaLabel: "View Vighnova UI/UX product work",
  },
  {
    index: "०३",
    label: "Motion",
    icon: "/images/graphics/icon-motion.svg",
    cta: "See Creative Tech",
    href: "/services/creative-technology",
    ariaLabel: "See Vighnova creative technology services",
  },
] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-bone"
    >
      {/* 8% opacity monumental jharokha arch perimeter outline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-4 bottom-0 hidden rounded-t-[9999px] rounded-b-[12px] border border-obsidian/[0.07] lg:block"
      />

      <div className="container-page relative pt-[86px] lg:pt-[97px]">
        <div className="flex items-center justify-between gap-4">
          <p className="type-label hidden text-obsidian sm:block">
            ०१ / विघ्नोवा स्टूडियो • INDORE
          </p>
          <p className="type-label ml-auto flex items-center gap-2 text-obsidian">
            <span aria-hidden="true" className="inline-block size-2 rounded-full bg-sage" />
            {siteConfig.availability}
          </p>
        </div>

        <div className="relative mx-auto mt-2 w-full max-w-[1280px] lg:mt-0 lg:h-[582px]">
          {/* Upper layer: studio eyebrow + oversized VIGHNOVA display wordmark */}
          <div className="relative z-20 flex flex-col items-center">
            <p className="flex items-center gap-2 pl-1 font-display text-[18px] font-bold uppercase leading-6 tracking-[0.1em] text-obsidian lg:text-[20px]">
              Studio
              <span aria-hidden="true" className="inline-block size-2 bg-vermilion" />
            </p>
            <h1
              id="hero-heading"
              className="mt-1 text-center font-display text-[clamp(3.5rem,13.4vw,11.25rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-obsidian"
            >
              Vighnova
            </h1>
          </div>

          {/* Middle layer: ivory & coral lotus blossom */}
          <div className="pointer-events-none relative z-10 mx-auto -mt-[14%] w-[94%] sm:w-[80%] lg:absolute lg:left-[149px] lg:top-0 lg:mx-0 lg:mt-0 lg:w-[981px] lg:max-w-none">
            <Image
              src="/images/home/lotus-blossom.png"
              alt=""
              width={1536}
              height={1024}
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 981px, 94vw"
              className="h-auto w-full"
            />
          </div>

          {/* Front layer: three frosted-glass service dock cards */}
          <div className="relative z-30 -mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:gap-6">
            {dockCards.map((card) => (
              <Link
                key={card.index}
                href={card.href}
                aria-label={card.ariaLabel}
                className="glass-light group flex min-h-[176px] flex-col items-center rounded-[12px] border border-obsidian/15 px-4 pb-7 pt-8 text-obsidian transition-all duration-150 hover:-translate-y-1 hover:border-obsidian/40 lg:min-h-[224px] lg:pb-[27px] lg:pt-[32px]"
              >
                <span className="flex items-center gap-[6px] rounded-full border border-obsidian/15 bg-[#ebe8e1cc] px-[13px] py-[5px]">
                  <span className="font-mono text-[12px] leading-[14px] tracking-[0.08em]">
                    {card.index}
                  </span>
                  <span className="font-sans text-[12px] font-medium leading-[14px] tracking-[0.08em]">
                    {card.label}
                  </span>
                </span>
                <Image
                  src={card.icon}
                  alt=""
                  width={36}
                  height={36}
                  unoptimized
                  className="mt-8 size-9 lg:mt-[42px]"
                />
                <span className="type-label mt-auto pt-6 text-center">{card.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <OrnamentStrip className="relative mt-10 lg:mt-[72px]" />
    </section>
  );
}
