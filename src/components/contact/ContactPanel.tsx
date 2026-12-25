import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Matte Obsidian left panel shared by the inquiry form and confirmation pages.
 */
export function ContactLeftPanel({ as: Heading = "h1" }: { as?: "h1" | "p" }) {
  return (
    <div className="relative overflow-hidden bg-obsidian p-8 text-bone md:p-10 lg:col-span-5 lg:p-12">
      <div className="jaali-field pointer-events-none absolute inset-y-0 left-0 w-[30%] max-w-[180px]" />
      <Image
        src="/images/graphics/mandala-engraving.svg"
        alt=""
        width={208}
        height={208}
        unoptimized
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 size-[208px] opacity-60"
      />

      <div className="relative flex h-full flex-col justify-between gap-16">
        <div className="flex flex-col gap-6">
          <p className="type-label inline-flex items-center gap-2 self-start rounded-full border border-bone/20 bg-obsidian-surface px-[17px] py-[7px] text-bone">
            <span aria-hidden="true" className="inline-block size-2 rounded-full bg-sage" />
            Booking projects for Q1 2027
          </p>
          <Heading className="font-display text-[clamp(2.25rem,4.4vw,3rem)] font-bold uppercase leading-[0.96] tracking-[-0.03em]">
            Let&apos;s build
            <br />
            what&apos;s next.
          </Heading>
          <p className="max-w-[360px] text-[18px] leading-[27px] text-bone/85">
            Tell us about your brand, product, or timeline. We respond to every serious inquiry
            within 24 hours.
          </p>
        </div>

        <dl className="flex flex-col">
          <div className="border-t border-bone/15 pb-4 pt-[17px]">
            <dt className="type-label text-vermilion">Email</dt>
            <dd className="mt-1 text-[16px] leading-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors duration-150 hover:text-vermilion"
              >
                {siteConfig.email}
              </a>
            </dd>
          </div>
          <div className="border-t border-bone/15 pb-4 pt-[17px]">
            <dt className="type-label text-vermilion">Studio base</dt>
            <dd className="mt-1 text-[16px] leading-6">
              Indore, India ({siteConfig.location.latitude}° N / {siteConfig.location.longitude}°
              E) — Worldwide
            </dd>
            {siteConfig.nap.streetAddress && (
              <dd className="mt-1 text-[14px] leading-5 text-bone/70">
                {siteConfig.nap.streetAddress}
              </dd>
            )}
            {siteConfig.nap.phone && (
              <dd className="mt-1 text-[14px] leading-5 text-bone/70">
                <a href={`tel:${siteConfig.nap.phone}`} className="hover:text-vermilion">
                  {siteConfig.nap.phone}
                </a>
              </dd>
            )}
            {siteConfig.nap.googleBusinessUrl && (
              <dd className="mt-1 text-[14px] leading-5 text-bone/70">
                <a
                  href={siteConfig.nap.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-vermilion"
                >
                  View on Google Maps
                </a>
              </dd>
            )}
          </div>
          <div className="border-t border-bone/15 pb-4 pt-[17px]">
            <dt className="type-label text-vermilion">Socials</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-x-2 text-[16px] leading-6">
              {siteConfig.socials.map((social, index) => (
                <span key={social.label} className="inline-flex items-center gap-2">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-bone/40">
                      /
                    </span>
                  )}
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-150 hover:text-vermilion"
                  >
                    {social.label}
                  </a>
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export function ContactRightPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-bone-warm p-6 sm:p-8 lg:col-span-7 lg:p-12">{children}</div>
  );
}

export function ContactBackLink() {
  return (
    <Link
      href="/work"
      className="type-label inline-flex items-center gap-2 text-obsidian/70 transition-colors duration-150 hover:text-obsidian"
    >
      <span aria-hidden="true">←</span> Explore case studies
    </Link>
  );
}
