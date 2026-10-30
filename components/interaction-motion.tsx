"use client";

import { usePathname } from "next/navigation";
import { gsap, motion, useGSAP } from "@/lib/motion";

const controlSelector =
  "a[href], button:not(:disabled), summary, label:has(input[type=radio])";
const arrowSelector =
  ".lucide-arrow-up-right, .lucide-arrow-right, .lucide-arrow-left, .lucide-arrow-down";

/** One delegated feedback layer also covers server-rendered and streamed content. */
export function InteractionMotion() {
  const pathname = usePathname();
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(motion.query, (context) => {
        const touched = new Set<HTMLElement>();
        type Mover = { x: gsap.QuickToFunc; y: gsap.QuickToFunc };
        const movers = new WeakMap<Element, Mover>();
        const mover = (arrow: Element): Mover => {
          let quick = movers.get(arrow);
          if (!quick) {
            const vars = { duration: motion.feedback, ease: motion.enter };
            quick = {
              x: gsap.quickTo(arrow, "x", vars),
              y: gsap.quickTo(arrow, "y", vars),
            };
            movers.set(arrow, quick);
          }
          return quick;
        };
        let pressed: HTMLElement | null = null;
        const find = (target: EventTarget | null) =>
          target instanceof Element
            ? target.closest<HTMLElement>(controlSelector)
            : null;
        const active = (node: HTMLElement) =>
          node.matches(":focus-visible") ||
          (matchMedia("(hover: hover)").matches && node.matches(":hover"));
        const feedback = context.add(
          "feedback",
          (node: HTMLElement, engaged: boolean) => {
            if (node.matches(":disabled") || node.closest("[inert]")) return;
            touched.add(node);
            node.dataset.gsapFeedback = "";
            const arrow = node.querySelector<SVGElement>(arrowSelector);
            if (arrow) {
              // Each arrow nudges the way it points.
              const distance = engaged
                ? arrow.getBoundingClientRect().width > 40 ? 6 : 3
                : 0;
              const is = (name: string) =>
                arrow.classList.contains(`lucide-arrow-${name}`);
              const move = mover(arrow);
              move.x(is("down") ? 0 : is("left") ? -distance : distance);
              move.y(is("up-right") ? -distance : is("down") ? distance : 0);
            }
            if (
              node.matches(
                "nav[aria-label='Primary navigation'] a, footer nav a",
              )
            ) {
              node.dataset.motionUnderline = "";
              gsap.to(node, {
                "--link-progress": engaged ? 1 : 0,
                duration: motion.feedback,
                ease: motion.enter,
                overwrite: "auto",
              });
            }
            // A fine underline makes the entire project link feel connected to its title.
            const title = node.querySelector<HTMLElement>(
              "[data-project-title], [data-link-title]",
            );
            if (title)
              gsap.to(title, {
                "--link-progress": engaged ? 1 : 0,
                duration: 0.24,
                ease: motion.enter,
                overwrite: true,
              });
          },
        ) as (node: HTMLElement, engaged: boolean) => void;
        const over = (event: PointerEvent) => {
          if (event.pointerType === "touch") return;
          const node = find(event.target);
          if (node && !node.contains(event.relatedTarget as Node | null))
            feedback(node, true);
        };
        const out = (event: PointerEvent) => {
          const node = find(event.target);
          if (node && !node.contains(event.relatedTarget as Node | null))
            feedback(node, node.matches(":focus-visible"));
        };
        const focus = (event: FocusEvent) => {
          const node = find(event.target);
          if (node) feedback(node, true);
        };
        const blur = (event: FocusEvent) => {
          const node = find(event.target);
          if (node) feedback(node, active(node));
        };
        const release = context.add("release", () => {
          if (!pressed) return;
          const node = pressed;
          pressed = null;
          gsap.to(node, {
            y: 0,
            duration: 0.16,
            ease: motion.enter,
            overwrite: "auto",
            clearProps: "transform",
          });
        }) as () => void;
        const down = context.add(
          "down",
          (event: PointerEvent | KeyboardEvent) => {
            if (event instanceof PointerEvent && event.button !== 0) return;
            if (
              event instanceof KeyboardEvent &&
              (![" ", "Enter"].includes(event.key) || event.repeat)
            )
              return;
            const node = find(event.target);
            if (!node) return;
            // Don't move large links, the gallery drag surface, or disclosure anchors.
            const surface = node.matches("button:not([aria-expanded]), label")
              ? node.tagName === "LABEL"
                ? node.querySelector<HTMLElement>("span")
                : node
              : null;
            if (!surface) return;
            release();
            pressed = surface;
            gsap.to(surface, {
              y: 1.5,
              duration: 0.1,
              ease: "power1.out",
              overwrite: "auto",
            });
          },
        ) as (event: PointerEvent | KeyboardEvent) => void;
        const fieldFocus = context.add("fieldFocus", (event: FocusEvent) => {
          if (
            !(event.target instanceof HTMLElement) ||
            !event.target.matches(
              "input:not([type=radio]):not([type=hidden]), textarea, select",
            )
          )
            return;
          const label = event.target
            .closest("[data-motion-field]")
            ?.querySelector("label");
          if (label)
            gsap.to(label, {
              y: event.type === "focusin" ? -2 : 0,
              duration: motion.feedback,
              ease: motion.enter,
              overwrite: true,
            });
        }) as (event: FocusEvent) => void;
        document.addEventListener("pointerover", over);
        document.addEventListener("pointerout", out);
        document.addEventListener("focusin", focus);
        document.addEventListener("focusout", blur);
        document.addEventListener("focusin", fieldFocus);
        document.addEventListener("focusout", fieldFocus);
        document.addEventListener("pointerdown", down);
        document.addEventListener("keydown", down);
        document.addEventListener("pointerup", release);
        document.addEventListener("pointercancel", release);
        document.addEventListener("keyup", release);
        window.addEventListener("blur", release);
        return () => {
          document.removeEventListener("pointerover", over);
          document.removeEventListener("pointerout", out);
          document.removeEventListener("focusin", focus);
          document.removeEventListener("focusout", blur);
          document.removeEventListener("focusin", fieldFocus);
          document.removeEventListener("focusout", fieldFocus);
          document.removeEventListener("pointerdown", down);
          document.removeEventListener("keydown", down);
          document.removeEventListener("pointerup", release);
          document.removeEventListener("pointercancel", release);
          document.removeEventListener("keyup", release);
          window.removeEventListener("blur", release);
          touched.forEach((node) => {
            delete node.dataset.gsapFeedback;
            delete node.dataset.motionUnderline;
          });
        };
      });
      return () => media.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );
  return null;
}
