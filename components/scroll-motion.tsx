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
                { clipPath: "inset(0 0 24% 0)", transform: "translateY(20px)" },
                { clipPath: "inset(0 0 0% 0)", transform: "none" },
              ],
              800,
            );
          } else if (node.dataset.motion === "sequence") {
            Array.from(node.children).forEach((child, i) =>
              animate(
                child as HTMLElement,
                [
                  { opacity: 0.2, transform: "translateX(16px)" },
                  { opacity: 1, transform: "none" },
                ],
                550,
                Math.min(i, 3) * 90,
              ),
            );
          } else {
            animate(
              node,
              [
                { opacity: 0.25, transform: "translateY(18px)" },
                { opacity: 1, transform: "none" },
              ],
              650,
            );
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -5% 0px" },
    );
    document
      .querySelectorAll<HTMLElement>("[data-motion]")
      .forEach((node) => observer.observe(node));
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
