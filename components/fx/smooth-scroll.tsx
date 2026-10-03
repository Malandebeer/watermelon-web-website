"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Inertial wheel scrolling for the whole page. Touch keeps the browser's
 * native momentum, anchor links glide, and it stays off for reduced motion.
 * Drives itself from requestAnimationFrame so sticky and scroll-linked
 * effects (project stack, marquee velocity) read the same eased position.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.13,
      wheelMultiplier: 1,
      smoothWheel: true,
      anchors: { offset: -88 },
    });

    // The mobile menu locks the body; keep the page still while it is open.
    const syncLock = () => {
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    };
    const observer = new MutationObserver(syncLock);
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
