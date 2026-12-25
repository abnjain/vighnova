import Image from "next/image";
import Link from "next/link";
import { JaaliPanel } from "@/components/ui/JaaliPanel";
import { SampleNote } from "@/components/ui/SampleNote";
import { SectionLabel } from "@/components/ui/SectionLabel";

const kpis = [
  { value: "40+", label: "Digital launches shipped" },
  { value: "3.2x", label: "Avg. conversion lift" },
  { value: "100%", label: "Senior-led execution" },
  { value: "12+", label: "Global markets served" },
];

export function ProofBand() {
  return (
    <section
      aria-labelledby="proof-heading"
      className="relative overflow-hidden bg-obsidian text-bone"
    >
      <JaaliPanel side="left" />
      <JaaliPanel side="right" />

      <div className="container-page relative py-16 md:py-20 lg:py-[120px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left zone — 4 cols */}
          <div className="flex flex-col justify-between gap-10 border-bone/15 pr-0 lg:col-span-4 lg:border-r lg:pr-[25px]">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <SectionLabel index="/ 02 ०२" label="Our Craft" tone="dark" />
              </div>
              <h2
                id="proof-heading"
                className="font-display text-[36px] font-bold uppercase leading-[0.96] tracking-[-0.03em] text-bone md:text-[48px] md:leading-[46px]"
              >
                Precision in
                <br />
                every pixel.
              </h2>
              <p className="max-w-[300px] text-[18px] leading-[27px] text-bone/85">
                Design engineering. Brand clarity.
                <br />
                Measurable commercial impact.
              </p>
            </div>

            <Link
              href="/services#process"
              className="group type-label inline-flex items-center gap-2 text-bone transition-colors duration-150 hover:text-vermilion"
            >
              Our process
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>

          {/* Center zone — 5 cols, scalloped mehrab arch frame */}
          <div className="flex lg:col-span-5 lg:flex-col lg:items-center lg:px-4">
            <figure className="w-full">
              <div className="mehrab-arch rounded-t-[9999px] rounded-b-[12px] border border-bone/20 bg-obsidian-surface p-[13px]">
                <div className="mehrab-clip relative h-[300px] w-full overflow-hidden bg-obsidian sm:h-[384px]">
                  <Image
                    src="/images/home/craft-showcase.jpg"
                    alt="Angled dark-mode digital product and hardware showcase built by Vighnova Studio"
                    fill
                    sizes="(min-width: 1024px) 482px, 90vw"
                    className="object-cover"
                  />
                  <Image
                    src="/images/graphics/mehrab-frame.svg"
                    alt=""
                    fill
                    unoptimized
                    className="pointer-events-none object-fill"
                  />
                </div>
              </div>
              <figcaption className="mt-4 flex items-center gap-3">
                <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
                <span className="type-label text-bone/80">
                  22.7196° N / 75.8577° E — Indore, India
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right zone — 3 cols, stacked KPI column */}
          <div className="flex flex-col justify-center gap-0 border-bone/15 lg:col-span-3 lg:border-l lg:pl-[25px]">
            <dl className="flex flex-col">
              {kpis.map((kpi, index) => (
                <div
                  key={kpi.label}
                  className={
                    index === kpis.length - 1
                      ? "relative py-4"
                      : "relative border-b border-bone/15 py-4"
                  }
                >
                  <dt className="sr-only">{kpi.label}</dt>
                  <dd>
                    <span className="block font-display text-[36px] font-bold leading-9 tracking-[-0.03em] text-bone">
                      {kpi.value}
                    </span>
                    <span className="mt-1 block text-[16px] leading-6 text-bone/80">
                      {kpi.label}
                    </span>
                  </dd>
                  {index < kpis.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[3px] left-1/2 inline-flex size-1.5 -translate-x-1/2 rotate-45 bg-vermilion"
                    />
                  )}
                </div>
              ))}
            </dl>
            <SampleNote tone="dark" className="mt-4">
              Sample metrics — replace with verified studio data before launch.
            </SampleNote>
          </div>
        </div>
      </div>
    </section>
  );
}
