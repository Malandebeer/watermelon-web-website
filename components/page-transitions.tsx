"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { navigateWithTransition, pageTransitionReady } from "@/lib/page-transition";

/**
 * Plays the blur transition for in-site links that change page. Same-page
 * section links, new tabs, downloads and modified clicks are left alone.
 */
// Back/forward keeps the browser's own scroll restoration.
let fromHistory = false;
if (typeof window !== "undefined")
  window.addEventListener("popstate", () => {
    fromHistory = true;
  });

export function PageTransitions() {
  const router = useRouter();
  const pathname = usePathname();

  // A new page always opens at its top (unless the link targets a section),
  // set before paint so the transition never shows the old scroll position.
  useLayoutEffect(() => {
    if (fromHistory) {
      fromHistory = false;
      return;
    }
    if (location.hash) return;
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }, [pathname]);

  useEffect(() => {
    // Two frames: the new route has committed and painted its first layout.
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(pageTransitionReady);
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      // The mobile menu closes first, then navigates through the same helper.
      if (link.closest("dialog")) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return;
      event.preventDefault();
      event.stopPropagation();
      navigateWithTransition(router.push, url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
