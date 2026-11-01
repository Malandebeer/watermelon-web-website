"use client";

import { usePathname } from "next/navigation";
import {
  gsap,
  motion,
  ScrollTrigger,
  SplitText,
  useGSAP,
} from "@/lib/motion";

/**
 * Visible by default; only offscreen content gets a single, quiet arrival.
 * Content in view on arrival never moves. Without JavaScript or with reduced
 * motion, nothing is hidden.
 */
export function ScrollMotion() {
  const pathname = usePathname();
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(motion.query, (context) => {
        const pending = new Set(
          Array.from(
            document.querySelectorAll<HTMLElement>("[data-motion]"),
          ).filter((node) => node.getBoundingClientRect().top >= innerHeight),
        );
        if (!pending.size) return;

        const parts = (node: HTMLElement) =>
          node.dataset.motion === "sequence"
            ? Array.from(node.children)
            : [node];

        // Settle offscreen content into its starting position so the arrival
        // plays where it can be seen.
        pending.forEach((node) => {
          const kind = node.dataset.motion;
          gsap.set(parts(node), {
            opacity: 0,
            y: kind === "heading" ? 0 : kind === "image" ? 24 : 16,
          });
        });

        const reveal = context.add(
          "reveal",
          (node: HTMLElement, delay = 0, pace = 1) => {
            if (!pending.delete(node)) return;
            const kind = node.dataset.motion;
            if (kind === "heading") {
              gsap.set(node, { clearProps: "opacity,transform" });
              const split = SplitText.create(node, { type: "lines" });
              gsap.from(split.lines, {
                y: 18,
                opacity: 0,
                duration: motion.heading * pace,
                delay,
                stagger: 0.06 * pace,
                ease: motion.enter,
                onComplete: () => split.revert(),
              });
              return;
            }
            gsap.to(parts(node), {
              y: 0,
              opacity: 1,
              duration: (kind === "image" ? motion.image : motion.heading) * pace,
              delay,
              stagger: 0.05 * pace,
              ease: motion.enter,
              clearProps: "transform,opacity",
            });
          },
        ) as (node: HTMLElement, delay?: number, pace?: number) => void;

        ScrollTrigger.batch([...pending], {
          start: "top 90%",
          once: true,
          onEnter: (batch, triggers) => {
            // A fast scroll shouldn't leave content fading in behind the
            // reader: quicker arrivals, no queueing.
            const fast = Math.abs(triggers[0]?.getVelocity() ?? 0) > 2400;
            batch.forEach((node, i) =>
              reveal(node as HTMLElement, fast ? 0 : i * 0.08, fast ? 0.4 : 1),
            );
          },
        });

        // Keyboard focus must never land on content that is still hidden.
        const focus = (event: FocusEvent) => {
          pending.forEach((node) => {
            if (node.contains(event.target as Node)) reveal(node);
          });
        };
        const refresh = () => ScrollTrigger.refresh();
        document.addEventListener("focusin", focus);
        document.addEventListener("disclosure-settled", refresh);
        return () => {
          document.removeEventListener("focusin", focus);
          document.removeEventListener("disclosure-settled", refresh);
        };
      });
      return () => media.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );
  return null;
}
