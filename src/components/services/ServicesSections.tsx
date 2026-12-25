import Link from "next/link";
import { capabilities, engagementModels, processSteps } from "@/content/services";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

export function CapabilityRows() {
  return (
    <section aria-labelledby="capabilities-list-heading">
      <div className="container-page">
        <h2 id="capabilities-list-heading" className="sr-only">
          Capabilities
        </h2>
        <div className="flex flex-col border-t border-obsidian/15">
          {capabilities.map((capability, index) => (
            <article
              key={capability.index}
              className="relative grid grid-cols-1 gap-6 border-b border-obsidian/15 pb-9 pt-9 lg:grid-cols-12 lg:gap-8"
            >
              {index < capabilities.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[4px] left-1/2 hidden size-1.5 -translate-x-1/2 rotate-45 bg-vermilion lg:block"
                />
              )}
              <p className="font-display text-[26px] font-bold leading-7 tracking-[-0.02em] lg:col-span-2">
                {capability.index === "01" ? "०१" : capability.index === "02" ? "०२" : "०३"} /{" "}
                {capability.index}
              </p>
              <div className="flex flex-col gap-2 lg:col-span-5">
                <h3 className="font-display text-[28px] font-bold leading-8 tracking-[-0.03em] sm:text-[36px] sm:leading-9">
                  {capability.title}
                </h3>
                <p className="max-w-[420px] text-[16px] leading-6 text-obsidian/85">
                  {capability.description}
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:col-span-5">
                {capability.tags.map((tag) => (
                  <li key={tag} className="type-label text-obsidian">
                    • {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessBand() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-obsidian text-bone"
    >
      <div className="jaali-field pointer-events-none absolute inset-y-0 left-0 w-[18%] max-w-[240px]" />
      <div className="container-page relative py-16 lg:py-[120px]">
        <div className="flex flex-col gap-8">
          <SectionLabel index="/ 02 ०२" label="How we work" tone="dark" />
          <h2 id="process-heading" className="sr-only">
            How we work
          </h2>
          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li
                key={step.index}
                className="flex flex-col gap-6 rounded-[12px] border border-bone/10 bg-obsidian-surface p-[25px]"
              >
                <div className="flex items-center justify-between">
                  <span className="type-label text-bone/70">{step.index}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block size-1.5 rotate-45 bg-vermilion"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="min-h-[56px] font-display text-[20px] font-bold leading-6 tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="text-[16px] leading-6 text-bone/80">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div aria-hidden="true" className="relative hidden h-2 items-center justify-around lg:flex">
            <span className="absolute left-[12.5%] right-[12.5%] top-1/2 h-px bg-vermilion" />
            {[0, 1, 2, 3].map((dot) => (
              <span key={dot} className="relative inline-block size-2 rotate-45 bg-vermilion" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EngagementModels() {
  return (
    <section aria-labelledby="engagement-heading" className="bg-bone py-16 lg:py-[120px]">
      <div className="container-page flex flex-col gap-8">
        <SectionLabel index="/ 03 ०३" label="Engagement models" />
        <h2 id="engagement-heading" className="sr-only">
          Engagement models
        </h2>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {engagementModels.map((model) => (
            <article
              key={model.title}
              className={cn(
                "flex flex-col justify-between gap-8 rounded-[12px] p-8 md:p-10 lg:col-span-6",
                model.variant === "dark"
                  ? "bg-obsidian text-bone"
                  : "border border-obsidian/15 bg-bone-warm text-obsidian",
              )}
            >
              <div className="flex flex-col gap-4">
                <p
                  className={cn(
                    "type-label",
                    model.variant === "dark" ? "text-vermilion" : "text-obsidian/70",
                  )}
                >
                  {model.eyebrow}
                </p>
                <h3 className="font-display text-[28px] font-bold leading-8 tracking-[-0.03em] sm:text-[36px] sm:leading-9">
                  {model.title}
                </h3>
                <p
                  className={cn(
                    "max-w-[440px] text-[18px] leading-[27px]",
                    model.variant === "dark" ? "text-bone/80" : "text-obsidian/85",
                  )}
                >
                  {model.description}
                </p>
              </div>
              <div>
                <Link
                  href="/contact"
                  className={cn(
                    "inline-flex items-center justify-center gap-2 text-[15px] font-medium leading-5 transition-colors duration-150",
                    model.variant === "dark"
                      ? "rounded-full bg-vermilion px-6 py-3 text-obsidian hover:bg-[#c7431f]"
                      : "rounded-[6px] border border-obsidian px-[25px] py-[13px] text-obsidian hover:bg-obsidian hover:text-bone",
                  )}
                >
                  {model.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
