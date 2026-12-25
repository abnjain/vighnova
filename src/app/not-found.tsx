import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Path Not Found — 404",
  description: "The page you are looking for could not be found. Let's guide you back.",
  robots: { index: false, follow: true },
};

const quickLinks = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "Inquire", href: "/contact" },
];

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian text-bone"
    >
      <div className="jaali-field pointer-events-none absolute inset-y-0 left-0 w-[18%] max-w-[259px]" />
      <div className="jaali-field-right pointer-events-none absolute inset-y-0 right-0 w-[18%] max-w-[259px]" />

      <div className="container-page relative flex flex-col items-center pb-16 pt-[120px] text-center lg:pb-[181px] lg:pt-[141px]">
        <div className="relative flex w-full max-w-[540px] items-center justify-center py-6">
          <Image
            src="/images/graphics/mehrab-baori-404.svg"
            alt=""
            width={336}
            height={330}
            priority
            className="h-[280px] w-auto sm:h-[330px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[clamp(7rem,16vw,12.25rem)] font-extrabold uppercase leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_#EBE8E1]"
          >
            404
          </span>
        </div>

        <p className="type-label mt-8 flex items-center gap-2.5 text-bone">
          <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
          / Error 404 — ०४
          <span aria-hidden="true" className="inline-block size-1.5 rotate-45 bg-vermilion" />
        </p>

        <h1
          id="not-found-heading"
          className="mt-4 font-display text-[clamp(2rem,4.5vw,3rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em]"
        >
          Path not found.
        </h1>

        <p className="mt-3 max-w-[576px] text-[18px] leading-[27px] text-bone/85">
          Even the best architects take a wrong turn through the stepwell.
          <br />
          Let&apos;s guide you back.
        </p>

        <div className="mt-8 flex flex-col items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-vermilion px-8 py-4 font-display text-[20px] font-bold leading-6 tracking-[-0.02em] text-obsidian transition-colors duration-150 hover:bg-[#c7431f]"
          >
            Return to Homepage →
          </Link>
          <nav aria-label="Quick recovery links" className="flex flex-wrap items-center justify-center gap-6">
            {quickLinks.map((link, index) => (
              <span key={link.href} className="flex items-center gap-6">
                {index > 0 && (
                  <span aria-hidden="true" className="type-label text-vermilion">
                    •
                  </span>
                )}
                <Link
                  href={link.href}
                  className="type-label text-bone/80 transition-colors duration-150 hover:text-bone"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
