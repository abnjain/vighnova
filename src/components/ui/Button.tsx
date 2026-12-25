import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant =
  | "pill-primary"
  | "pill-outline"
  | "pill-outline-dark"
  | "pill-bone"
  | "pill-vermilion"
  | "pill-dark"
  | "rect-outline"
  | "rect-outline-bone"
  | "cta";

const variants: Record<Variant, string> = {
  "pill-primary":
    "inline-flex items-center justify-center gap-2 rounded-full bg-vermilion px-5 py-2 text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-[#c7431f]",
  "pill-outline":
    "inline-flex items-center justify-center gap-2 rounded-full border border-obsidian px-[17px] py-[9px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-bone",
  "pill-outline-dark":
    "inline-flex items-center justify-center gap-2 rounded-full border border-bone/70 px-[17px] py-[9px] text-[15px] font-medium leading-5 text-bone transition-colors duration-150 hover:bg-bone hover:text-obsidian",
  "pill-bone":
    "inline-flex items-center justify-center gap-2 rounded-full bg-bone px-5 py-[10px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-white",
  "pill-vermilion":
    "inline-flex items-center justify-center gap-2 rounded-full bg-vermilion px-6 py-3 text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-[#c7431f]",
  "pill-dark":
    "inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-4 py-[8.5px] text-[15px] font-medium leading-5 text-bone transition-colors duration-150 hover:bg-obsidian-surface",
  "rect-outline":
    "inline-flex items-center justify-center gap-2 rounded-[6px] border border-obsidian px-[21px] py-[13px] text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-obsidian hover:text-bone",
  "rect-outline-bone":
    "inline-flex items-center justify-center gap-2 rounded-[6px] border border-bone/60 px-[21px] py-[13px] text-[15px] font-medium leading-5 text-bone transition-colors duration-150 hover:bg-bone hover:text-obsidian",
  cta: "inline-flex items-center justify-center gap-2 rounded-full bg-vermilion px-8 py-4 font-display text-[20px] font-bold leading-6 tracking-[-0.02em] text-obsidian transition-colors duration-150 hover:bg-[#c7431f]",
};

export interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  external?: boolean;
  ariaLabel?: string;
  withDot?: boolean;
}

export function ButtonLink({
  href,
  variant = "pill-primary",
  className,
  children,
  external = false,
  ariaLabel,
  withDot = false,
}: ButtonLinkProps) {
  const classes = cn(variants[variant], className);
  const content = (
    <>
      {withDot && (
        <span aria-hidden="true" className="inline-block size-[6px] shrink-0 bg-vermilion" />
      )}
      {children}
    </>
  );

  if (external || href.startsWith("mailto:") || href.startsWith("https://")) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
