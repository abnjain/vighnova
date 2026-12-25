"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const KNOWN_ROUTES = ["/", "/work", "/services", "/studio", "/journal", "/contact", "/privacy", "/terms"];

function isKnownRoute(pathname: string): boolean {
  if (KNOWN_ROUTES.includes(pathname)) return true;
  return ["/work/", "/services/", "/journal/", "/contact/"].some((prefix) =>
    pathname.startsWith(prefix),
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onDarkPage = !isKnownRoute(pathname ?? "/");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && (pathname ?? "").startsWith(`${href}/`));

  const ctaLabel = pathname === "/" ? "Drop Us a Line" : "Start a Project";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-page flex items-center justify-between gap-4 py-4 lg:py-[24px]">
        <Link
          href="/"
          aria-label="Vighnova Studio — home"
          onClick={() => setOpen(false)}
          className="glass-chrome flex shrink-0 items-center gap-2 rounded-full border border-obsidian/15 px-[17px] py-[9px] transition-colors duration-150 hover:border-obsidian/40"
        >
          <Image
            src="/images/graphics/logo-emblem.svg"
            alt=""
            width={28}
            height={31}
            unoptimized
            className="h-[30px] w-[28px]"
          />
          <span className="font-display text-[20px] font-bold leading-6 tracking-[-0.025em] text-obsidian">
            Vighnova
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className={cn(
            "hidden items-center gap-[6px] rounded-full p-[6px] lg:flex",
            onDarkPage ? "border border-bone/20 bg-obsidian-surface" : "bg-obsidian",
          )}
        >
          <Link
            href="/contact"
            className="rounded-full bg-vermilion px-5 py-2 text-[15px] font-medium leading-5 text-obsidian transition-colors duration-150 hover:bg-[#c7431f]"
          >
            + Start a Project
          </Link>
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-[15px] font-medium leading-5 transition-colors duration-150",
                isActive(item.href)
                  ? "bg-obsidian-surface text-bone"
                  : "text-bone/90 hover:bg-obsidian-surface/70 hover:text-bone",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            className={cn(
              "hidden items-center gap-[10px] rounded-full px-[21px] py-[11px] text-[15px] font-medium leading-5 transition-colors duration-150 md:inline-flex",
              onDarkPage
                ? "border border-bone/40 bg-obsidian text-bone hover:bg-obsidian-surface"
                : "border border-obsidian bg-bone text-obsidian hover:bg-bone-warm",
            )}
          >
            <span aria-hidden="true" className="inline-block size-[6px] bg-vermilion" />
            {ctaLabel}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "relative flex size-11 items-center justify-center rounded-full border transition-colors duration-150 lg:hidden",
              onDarkPage
                ? "border-bone/30 bg-obsidian text-bone"
                : "border-obsidian bg-bone text-obsidian",
            )}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden="true" className="flex w-[18px] flex-col gap-[5px]">
              <span
                className={cn(
                  "block h-[1.5px] w-full bg-current transition-transform duration-150",
                  open && "translate-y-[6.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-[1.5px] w-full bg-current transition-opacity duration-150",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "block h-[1.5px] w-full bg-current transition-transform duration-150",
                  open && "-translate-y-[6.5px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 top-[70px] z-40 overflow-y-auto bg-obsidian px-5 pb-12 pt-10 text-bone lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {[{ label: "Home", href: "/" }, ...primaryNav, { label: "Contact", href: "/contact" }].map(
              (item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between border-b border-bone/10 py-5 font-display text-[32px] font-bold uppercase leading-8 tracking-[-0.03em]",
                    isActive(item.href) ? "text-vermilion" : "text-bone",
                  )}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-[18px]">
                    ↗
                  </span>
                </Link>
              ),
            )}
          </nav>
          <div className="mt-8 flex flex-col gap-4">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-vermilion px-6 py-4 font-display text-[20px] font-bold tracking-[-0.02em] text-obsidian"
            >
              + Start a Project
            </Link>
            <a
              href={`mailto:${siteConfig.email}`}
              className="type-label text-center text-bone/70"
            >
              {siteConfig.email}
            </a>
            <p className="type-label text-center text-bone/50">
              {siteConfig.location.city}, {siteConfig.location.country}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
