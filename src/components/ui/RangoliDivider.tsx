import { cn } from "@/lib/utils";

/**
 * Minimalist horizontal rangoli ornament: hairline with a centred vermilion
 * diamond (6px square rotated 45°).
 */
export function RangoliDivider({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative flex w-full items-center justify-center py-[8px]", className)}
    >
      <div
        className={cn(
          "h-px w-full",
          tone === "dark" ? "bg-bone/20" : "bg-obsidian/15",
        )}
      />
      <span className="absolute left-1/2 top-1/2 size-[6px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-vermilion" />
    </div>
  );
}
