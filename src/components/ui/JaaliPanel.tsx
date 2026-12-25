import { cn } from "@/lib/utils";

/**
 * Carved jaali latticework margin panel used inside full-bleed Matte Obsidian
 * bands. Pure CSS, 16% opacity, fading inward.
 */
export function JaaliPanel({
  side = "left",
  className,
}: {
  side?: "left" | "right";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-0 w-[22%] max-w-[260px]",
        side === "left" ? "jaali-field left-0" : "jaali-field-right right-0",
        className,
      )}
    />
  );
}
