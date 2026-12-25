import { cn } from "@/lib/utils";

/**
 * Visible disclosure for sample figures and stories that are not yet verified
 * client facts. Render it next to any proof point pulled from sample content.
 */
export function SampleNote({
  children = "Sample content — replace with verified client data before launch.",
  tone = "light",
  className,
}: {
  children?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      data-sample="true"
      className={cn(
        "type-label text-[10px] leading-[14px]",
        tone === "dark" ? "text-bone/60" : "text-slate-ink",
        className,
      )}
    >
      {children}
    </p>
  );
}
