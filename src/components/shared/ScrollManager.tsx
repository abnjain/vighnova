"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const MIN_GLIDE_MS = 600;
const MAX_GLIDE_MS = 1100;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToHash(hash: string, behavior: ScrollBehavior): boolean {
  const id = decodeURIComponent(hash.slice(1));
  if (!id) return false;
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior, block: "start" });
  return true;
}

/**
 * Glides the viewport from its current position to the top of the page with an
 * ease-out curve. User input cancels the glide so scrolling never fights them.
 */
function glideToTop(): () => void {
  const startY = window.scrollY;
  if (startY <= 0) return () => {};

  if (prefersReducedMotion()) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => {};
  }

  const duration = Math.min(MAX_GLIDE_MS, Math.max(MIN_GLIDE_MS, startY * 0.12));
  const startedAt = performance.now();
  let frame = 0;

  const stop = () => {
    window.cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
  };

  const step = (now: number) => {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    window.scrollTo({ top: Math.round(startY * (1 - eased)), left: 0, behavior: "instant" });
    if (progress < 1) {
      frame = window.requestAnimationFrame(step);
    } else {
      stop();
    }
  };

  frame = window.requestAnimationFrame(step);
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);
  return stop;
}

/**
 * Route changes always start at the top of the page: a freshly opened page
 * enters from its bottom and glides up to the start, while links that carry a
 * section hash jump straight to that section. Browser scroll restoration is
 * disabled so back/forward and menu clicks never resume mid-page.
 */
export function ScrollManager() {
  const pathname = usePathname();
  const isFirstRun = useRef(true);
  const cancelGlide = useRef<() => void>(() => {});

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    const first = isFirstRun.current;
    isFirstRun.current = false;

    cancelGlide.current();
    cancelGlide.current = () => {};

    const { hash } = window.location;
    if (hash && scrollToHash(hash, "instant")) return;

    if (first) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    const bottom = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    window.scrollTo({ top: bottom, left: 0, behavior: "instant" });
    cancelGlide.current = glideToTop();

    return () => cancelGlide.current();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.hash) return;

      const samePage =
        url.pathname === window.location.pathname && url.search === window.location.search;
      if (!samePage) return;

      // Clicking the menu item for the page you are already on: return to the top.
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: prefersReducedMotion() ? "instant" : "smooth",
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
