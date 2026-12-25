import { cn } from "@/lib/utils";

/**
 * Section eyebrow in JetBrains Mono: `/ ०३  ◈  CAPABILITIES`
 */
export function SectionLabel({
  index,
  label,
  tone = "light",
  className,
}: {
  index: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "type-label flex items-center gap-[10px]",
        tone === "dark" ? "text-bone" : "text-obsidian",
        className,
      )}
    >
      <span>{index}</span>
      <span
        aria-hidden="true"
        className="inline-block size-[6px] shrink-0 rotate-45 bg-vermilion"
      />
      <span>{label}</span>
    </p>
  );
}
