import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * 14px Chanderi / Warli geometric transition border — the zig-zag divider with
 * vermilion diamonds between editorial bands.
 */
export function OrnamentStrip({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("overflow-hidden", className)}>
      <Image
        src="/images/graphics/ornament-strip.svg"
        alt=""
        width={1436}
        height={14}
        unoptimized
        className="block h-[14px] w-full"
      />
    </div>
  );
}
