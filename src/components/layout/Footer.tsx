import Image from "next/image";
import Link from "next/link";
import { footerNav, legalNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-obsidian/15 bg-bone">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left half — 45° diagonal cutout Nova Vermilion CTA block */}
        <Link
          href="/contact"
          aria-label="Start a project with Vighnova Studio"
          className="cta-cutout group relative flex min-h-[288px] flex-col justify-between gap-12 overflow-hidden bg-vermilion px-6 pb-8 pt-10 text-obsidian md:px-10 md:pb-10 md:pt-12 lg:col-span-6 lg:min-h-[348px] lg:px-12 lg:py-12"
        >
          <Image
            src="/images/graphics/radial-ornament.svg"
            alt=""
            width={224}
            height={224}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -right-14 size-[224px] opacity-80"
          />
          <h2 className="relative max-w-[448px] font-display text-[36px] font-bold uppercase leading-[0.96] tracking-[-0.03em] md:text-[48px] md:leading-[46px]">
            Let&apos;s Build
            <br />
            What&apos;s Next
          </h2>
          <span className="relative flex justify-end">
            <span className="flex size-12 items-center justify-center rounded-full border border-obsidian font-display text-[20px] font-bold leading-6 tracking-[-0.02em] transition-transform duration-150 group-hover:translate-x-1">
              <span aria-hidden="true">→</span>
            </span>
          </span>
        </Link>

        {/* Right half — unified Vighnova footer */}
        <div className="flex flex-col gap-6 border-t border-obsidian/15 bg-bone-warm px-6 py-10 md:px-10 md:py-12 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-[49px] lg:pr-12">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Image
                src="/images/graphics/logo-mark.svg"
                alt=""
                width={20}
                height={20}
                unoptimized
                className="size-5"
              />
              <span className="font-display text-[20px] font-bold leading-6 tracking-[-0.02em]">
                Vighnova
              </span>
            </div>
            <p className="type-label text-obsidian">{siteConfig.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-obsidian/15 pt-[17px]">
            <nav aria-label="Footer" className="flex flex-col gap-[6px]">
              {footerNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[16px] leading-6 text-obsidian transition-colors duration-150 hover:text-vermilion"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Social" className="flex flex-col gap-[6px]">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[16px] leading-6 text-obsidian transition-colors duration-150 hover:text-vermilion"
                >
                  {social.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-y-4 border-t border-obsidian/15 pt-[13px]">
            <p className="type-label text-obsidian">© 2026 Vighnova Studio</p>
            <div className="flex flex-wrap items-center gap-3">
              {legalNav.map((item, i) => (
                <span key={item.href} className="type-label flex items-center gap-3 text-obsidian">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-obsidian/75">
                      •
                    </span>
                  )}
                  <Link
                    href={item.href}
                    className="transition-colors duration-150 hover:text-vermilion"
                  >
                    {item.label}
                  </Link>
                </span>
              ))}
              <span aria-hidden="true" className="type-label text-obsidian/75">
                •
              </span>
              <a
                href={`mailto:${siteConfig.email}?subject=Careers%20at%20Vighnova%20Studio`}
                className="type-label text-obsidian transition-colors duration-150 hover:text-vermilion"
              >
                Careers
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
