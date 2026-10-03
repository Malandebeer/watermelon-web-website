"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";

/**
 * A round label that trails the pointer while it is over any element with a
 * `data-cursor-label` attribute, e.g. `data-cursor-label="Visit site"`.
 * Mounted once per page. Fine pointers only; touch and reduced-motion users
 * keep the normal cursor and see nothing extra.
 */
export function CursorLabel() {
  const reduce = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const springX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;
    const root = document.documentElement;
    root.dataset.cursorReady = "";

    let current: Element | null = null;
    let lastX = -1;
    let lastY = -1;

    function track(target: Element | null, clientX: number, clientY: number) {
      const next = target?.closest?.("[data-cursor-label]") ?? null;
      if (next === current) return;
      // Jump to the pointer on entry so the label doesn't fly in from the last spot.
      if (!current && next) {
        springX.jump(clientX);
        springY.jump(clientY);
      }
      current = next;
      setLabel(next?.getAttribute("data-cursor-label") ?? null);
    }

    function onMove(event: PointerEvent) {
      lastX = event.clientX;
      lastY = event.clientY;
      x.set(lastX);
      y.set(lastY);
      track(event.target as Element | null, lastX, lastY);
    }

    function onLeave() {
      current = null;
      setLabel(null);
    }

    function onScroll() {
      // Content moves under a still pointer, so re-check what is under it.
      if (lastX < 0) return;
      track(document.elementFromPoint(lastX, lastY), lastX, lastY);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      delete root.dataset.cursorReady;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, springX, springY, x, y]);

  return (
    <motion.div className="fx-cursor" style={{ x: springX, y: springY }} aria-hidden="true">
      <AnimatePresence>
        {label ? (
          <motion.span
            key="label"
            className="fx-cursor-bubble"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
          >
            {label}
            <ArrowUpRight size={14} aria-hidden="true" />
          </motion.span>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
