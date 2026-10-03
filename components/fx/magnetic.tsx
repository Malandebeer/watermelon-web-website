"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

type MagneticProps = {
  children: ReactNode;
  /** How far the element follows the pointer, as a fraction of the offset. */
  strength?: number;
  /** Extra distance (px) around the element where the pull starts. */
  reach?: number;
  className?: string;
};

/**
 * Pulls its child toward the pointer when it comes close, then springs back.
 * Also records where the pointer entered (--fx/--fy) so a `.fx-fill` child can
 * flood from that spot. Only runs on fine pointers with motion allowed.
 */
export function Magnetic({ children, strength = 0.45, reach = 60, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.6 });

  useEffect(() => {
    const element = ref.current;
    if (!element || reduce) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    let frame = 0;
    let pending: PointerEvent | null = null;

    function update() {
      frame = 0;
      if (!element || !pending) return;
      // Measure the untransformed box so the pull doesn't feed back into itself.
      const rect = element.getBoundingClientRect();
      const cx = rect.left + rect.width / 2 - springX.get();
      const cy = rect.top + rect.height / 2 - springY.get();
      const dx = pending.clientX - cx;
      const dy = pending.clientY - cy;
      const insideX = Math.abs(dx) < rect.width / 2 + reach;
      const insideY = Math.abs(dy) < rect.height / 2 + reach;
      if (insideX && insideY) {
        x.set(dx * strength);
        y.set(dy * strength);
      } else {
        x.set(0);
        y.set(0);
      }
    }

    function onMove(event: PointerEvent) {
      pending = event;
      if (!frame) frame = requestAnimationFrame(update);
    }

    function reset() {
      x.set(0);
      y.set(0);
    }

    function onEnter(event: PointerEvent) {
      if (!element) return;
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--fx", `${event.clientX - rect.left}px`);
      element.style.setProperty("--fy", `${event.clientY - rect.top}px`);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    element.addEventListener("pointerenter", onEnter);
    element.addEventListener("pointerleave", onEnter);
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      element.removeEventListener("pointerenter", onEnter);
      element.removeEventListener("pointerleave", onEnter);
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [reduce, reach, strength, springX, springY, x, y]);

  return (
    <motion.span
      ref={ref}
      className={className}
      style={{ display: "inline-flex", x: springX, y: springY }}
    >
      {children}
    </motion.span>
  );
}
