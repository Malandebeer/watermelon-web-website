"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * A section that arrives as an inset, rounded card and opens out to full
 * bleed as it reaches the top of the viewport.
 */
export function ExpandSection({
  children,
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const inset = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const clipPath = useMotionTemplate`inset(0% ${inset}% 0% ${inset}% round ${radius}px)`;

  return (
    <motion.section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={className}
      style={reduce ? undefined : { clipPath }}
    >
      {children}
    </motion.section>
  );
}
