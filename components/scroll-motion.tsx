"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Progressive enhancement: content remains visible without JavaScript. */
export function ScrollMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;
    const active = new Set<Animation>();
    function animate(
      node: HTMLElement,
      frames: Keyframe[],
      duration: number,
      delay = 0,
    ) {
      const animation = node.animate(frames, {
        duration,
        delay,
        easing: "cubic-bezier(.16,1,.3,1)",
        fill: "backwards",
      });
      active.add(animation);
      animation.onfinish = () => active.delete(animation);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          const node = entry.target as HTMLElement;
          if (preference.matches || node.matches(":focus-within")) return;
          if (node.dataset.motion === "image") {
            animate(
              node,
              [
                { opacity: 0.86, transform: "translateY(12px)" },
                { opacity: 1, transform: "none" },
              ],
              500,
            );
          } else if (node.dataset.motion === "sequence") {
            Array.from(node.children).forEach((child, i) =>
              animate(
                child as HTMLElement,
                [
                  { opacity: 0.85, transform: "translateY(8px)" },
                  { opacity: 1, transform: "none" },
                ],
                360,
                Math.min(i, 3) * 50,
              ),
            );
          } else {
            animate(
              node,
              [
                { opacity: 0.85, transform: "translateY(8px)" },
                { opacity: 1, transform: "none" },
              ],
              360,
            );
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 60px 0px" },
    );
    document
      .querySelectorAll<HTMLElement>("[data-motion]")
      .forEach((node) => {
        const rect = node.getBoundingClientRect();
        // Never rewind something the visitor can already read on arrival.
        if (rect.top >= window.innerHeight) observer.observe(node);
      });
    const stop = () => {
      if (preference.matches) {
        observer.disconnect();
        active.forEach((animation) => animation.cancel());
        active.clear();
      }
    };
    preference.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      active.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", stop);
    };
  }, [pathname]);
  return null;
}
