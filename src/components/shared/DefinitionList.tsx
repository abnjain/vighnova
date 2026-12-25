import type { GlossaryTerm } from "@/types";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Definition and explanation block — <dl> with <dfn> terms.
 * Used on capability pages so key concepts are explicit and extractable.
 */
export function DefinitionList({
  terms,
  index = "/ ०४",
  label = "Concepts, defined",
  title = "Terms used on this page",
}: {
  terms: GlossaryTerm[];
  index?: string;
  label?: string;
  title?: string;
}) {
  if (terms.length === 0) return null;
  const headingId = `definitions-${terms[0].service}`;

  return (
    <section aria-labelledby={headingId} className="bg-bone">
      <div className="container-page">
        <div className="flex flex-col gap-6 rounded-[12px] border border-obsidian/15 bg-bone-warm p-6 md:p-10">
          <div className="flex flex-col gap-3">
            <SectionLabel index={index} label={label} />
            <h2 id={headingId} className="type-title-lg text-obsidian">
              {title}
            </h2>
          </div>
          <dl className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {terms.map((item) => (
              <div key={item.term} className="border-t border-obsidian/15 py-5">
                <dt className="font-display text-[20px] font-bold leading-6 tracking-[-0.02em] text-obsidian">
                  <dfn className="not-italic">{item.term}</dfn>
                </dt>
                <dd className="mt-2 max-w-[520px] text-[16px] leading-6 text-obsidian/85">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
