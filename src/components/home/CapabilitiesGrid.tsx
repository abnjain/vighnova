import Image from "next/image";
import Link from "next/link";
import { KolamStar } from "@/components/ui/KolamStar";
import { RangoliDivider } from "@/components/ui/RangoliDivider";
import { SectionLabel } from "@/components/ui/SectionLabel";

const cards = [
  {
    index: "01",
    title: "Brand Systems",
    description:
      "Identity playbooks, typography, and visual worlds built to command category authority.",
    image: "/images/home/capability-brand.jpg",
    imageAlt: "Minimalist luxury packaging and editorial stationery beside carved sandstone",
    href: "/services/brand-identity",
    ariaLabel: "Explore Brand Systems — brand identity services",
  },
  {
    index: "02",
    title: "Web & Product UI/UX",
    description:
      "Conversion-engineered websites, SaaS interfaces, and mobile apps designed for clarity.",
    image: "/images/home/capability-product.jpg",
    imageAlt: "Dark-mode product interface floating above stepped black stone geometry",
    href: "/services/ui-ux-design",
    ariaLabel: "Explore Web & Product UI/UX services",
  },
  {
    index: "03",
    title: "Creative Tech & Motion",
    description:
      "Interactive WebGL, design systems, and kinetic storytelling that make brands unforgettable.",
    image: "/images/home/capability-motion.jpg",
    imageAlt: "Sculptural matte obsidian glass kinetic form lit in vermilion",
    href: "/services/creative-technology",
    ariaLabel: "Explore Creative Tech & Motion services",
  },
];

export function CapabilitiesGrid() {
  return (
    <section aria-labelledby="capabilities-heading" className="bg-bone pb-10 pt-12 md:pt-14 lg:pb-1 lg:pt-[55px]">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-6">
          {/* Intro column — 3 cols */}
          <div className="flex flex-col justify-between gap-8 px-0 lg:col-span-3 lg:pr-4">
            <div className="flex flex-col gap-4">
              <SectionLabel index="/ 03 ०३" label="Capabilities" />
              <h2
                id="capabilities-heading"
                className="font-display text-[36px] font-bold uppercase leading-[0.96] tracking-[-0.03em] md:text-[44px] md:leading-[44px]"
              >
                Systems for
                <br />
                ambitious
                <br />
                brands.
              </h2>
              <RangoliDivider className="w-[128px]" />
              <p className="max-w-[286px] text-[16px] leading-6 text-obsidian/85">
                From zero-to-one brand architecture to high-converting web platforms, we engineer
                cohesive digital ecosystems.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-[6px] border border-obsidian px-[21px] py-[13px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-bone"
              >
                View all services
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Capability cards — 3 × 3 cols */}
          {cards.map((card) => (
            <article
              key={card.index}
              className="flex flex-col gap-6 rounded-[12px] border border-obsidian/15 bg-bone-warm p-[25px] lg:col-span-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-medium leading-4 tracking-[0.08em] text-obsidian">
                  {card.index}
                </span>
                <KolamStar className="size-3 text-obsidian" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="min-h-[56px] pb-2 font-display text-[26px] font-bold leading-[28px] tracking-[-0.02em]">
                  {card.title}
                </h3>
                <p className="text-[16px] leading-6 text-obsidian/85">{card.description}</p>
              </div>
              <Link
                href={card.href}
                aria-label={card.ariaLabel}
                className="mt-auto inline-flex size-9 items-center justify-center rounded-full border border-obsidian text-[15px] transition-colors duration-150 hover:bg-obsidian hover:text-bone"
              >
                <span aria-hidden="true">↗</span>
              </Link>
              <div className="relative h-[176px] w-full overflow-hidden bg-bone">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 300px, 90vw"
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
