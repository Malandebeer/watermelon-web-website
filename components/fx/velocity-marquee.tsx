"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

type Row = { items: readonly string[]; direction: 1 | -1; outline?: boolean };

const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

/**
 * Oversized type that drifts on its own, then speeds up, reverses and leans
 * with the reader's scroll. Each row is the same strip repeated four times
 * and wrapped, so it never runs out.
 */
function MarqueeRow({ items, direction, outline }: Row) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [-2400, 0, 2400], [-6, 0, 6], { clamp: false });
  const skew = useTransform(smooth, [-2400, 0, 2400], [10, 0, -10]);
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const heading = useRef<1 | -1>(direction);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const b = boost.get();
    if (b < -0.05) heading.current = (-direction as 1 | -1);
    else if (b > 0.05) heading.current = direction;
    const step = heading.current * 1.4 * (delta / 1000) * (1 + Math.abs(b));
    baseX.set(baseX.get() + step);
  });

  const strip = (
    <span className="fx-marquee-strip">
      {items.map((item) => (
        <span key={item} className="fx-marquee-item">
          {item}
          <Image
            className="fx-marquee-mark"
            src="/icons/melon-slice.svg"
            width={64}
            height={38}
            alt=""
            aria-hidden="true"
            unoptimized
          />
        </span>
      ))}
    </span>
  );

  return (
    <div className={`fx-marquee-row${outline ? " fx-marquee-outline" : ""}`}>
      <motion.div className="fx-marquee-track" style={{ x, skewX: reduce ? 0 : skew }}>
        {strip}
        {strip}
        {strip}
        {strip}
      </motion.div>
    </div>
  );
}

export function VelocityMarquee({ rows, label }: { rows: Row[]; label: string }) {
  return (
    <div className="fx-marquee" role="img" aria-label={label}>
      {rows.map((row, index) => (
        <MarqueeRow key={index} {...row} />
      ))}
    </div>
  );
}
