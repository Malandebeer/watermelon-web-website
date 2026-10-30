"use client";

import { usePathname } from "next/navigation";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, motion, useGSAP } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/** Visible by default; only offscreen content gets a single, quiet arrival. */
export function ScrollMotion() {
  const pathname = usePathname();
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(motion.query, (context) => {
        document
          .querySelectorAll<HTMLElement>("[data-motion]")
          .forEach((node) => {
            if (node.getBoundingClientRect().top < innerHeight) return;
            ScrollTrigger.create({
              trigger: node,
              start: "top bottom+=40",
              once: true,
              onEnter: () =>
                context.add(() => {
                  if (node.matches(":focus-within")) return;
                  const sequence = node.dataset.motion === "sequence";
                  const image = node.dataset.motion === "image";
                  gsap.fromTo(
                    sequence ? node.children : node,
                    { y: image ? 12 : 8, opacity: 0.86 },
                    {
                      y: 0,
                      opacity: 1,
                      duration: image ? 0.5 : 0.36,
                      stagger: sequence ? { amount: 0.1 } : 0,
                      ease: motion.enter,
                      clearProps: "transform,opacity",
                    },
                  );
                }),
            });
          });
        const refresh = () => ScrollTrigger.refresh();
        document.addEventListener("disclosure-settled", refresh);
        return () =>
          document.removeEventListener("disclosure-settled", refresh);
      });
      return () => media.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );
  return null;
}
