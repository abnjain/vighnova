"use client";

import { useMemo, useState, type ReactNode } from "react";
import type { Project, ProjectCategory } from "@/types";
import { RangoliDivider } from "@/components/ui/RangoliDivider";
import { WorkCard } from "@/components/work/WorkCard";
import { cn, toDevanagari } from "@/lib/utils";

const FILTERS: Array<{ label: string; value: ProjectCategory | "all" }> = [
  { label: "All", value: "all" },
  { label: "Brand Identity", value: "Brand Identity" },
  { label: "UI/UX Product", value: "UI/UX Product" },
  { label: "Web & Motion", value: "Web & Motion" },
  { label: "Packaging", value: "Packaging" },
];

export function WorkGrid({ projects, heading }: { projects: Project[]; heading: ReactNode }) {
  const [active, setActive] = useState<ProjectCategory | "all">("all");

  const visible = useMemo(
    () =>
      active === "all"
        ? projects
        : projects.filter((project) => project.categories.includes(active)),
    [active, projects],
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        {heading}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap gap-2 lg:max-w-[560px] lg:justify-end"
        >
          {FILTERS.map((filter) => {
            const count =
              filter.value === "all"
                ? projects.length
                : projects.filter((p) => p.categories.includes(filter.value as ProjectCategory))
                    .length;
            const selected = active === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(filter.value)}
                className={cn(
                  "rounded-full px-[17px] py-[9px] text-[15px] font-medium leading-5 transition-colors duration-150",
                  selected
                    ? "bg-obsidian px-4 py-[8.5px] text-bone"
                    : "border border-obsidian/30 text-obsidian hover:border-obsidian hover:bg-bone-warm",
                )}
              >
                {filter.label} ({toDevanagari(String(count).padStart(2, "0"))})
              </button>
            );
          })}
        </div>
      </div>

      <RangoliDivider />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {visible.map((project, index) => (
          <WorkCard key={project.slug} project={project} index={index} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="text-[16px] text-slate-ink">
          No case studies in this discipline yet — explore all work instead.
        </p>
      )}
    </div>
  );
}
