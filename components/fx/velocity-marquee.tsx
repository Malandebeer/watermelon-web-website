"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import {
  useAnimationFrame,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "motion/react";

type Row = { items: readonly string[]; direction: 1 | -1; outline?: boolean };


/**
 * Oversized type that drifts on its own, then speeds up, reverses and leans
 * with the reader's scroll. Each row is the same strip repeated four times
 * and wrapped, so it never runs out. The track is moved with a pixel
 * translate3d written straight to the element (no skew, no React renders),
 * which keeps Safari on the compositor and the text from re-rasterising.
 */
function MarqueeRow({ items, direction, outline }: Row) {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const period = useRef(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const heading = useRef<1 | -1>(direction);

  useLayoutEffect(() => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const measure = () => {
      period.current = first.getBoundingClientRect().width;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(first);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    const el = track.current;
    const width = period.current;
    if (reduce || !el || !width) return;
    const boost = Math.max(-6, Math.min(6, (smooth.get() / 2400) * 6));
    if (boost < -0.05) heading.current = (-direction as 1 | -1);
    else if (boost > 0.05) heading.current = direction;
    // Cap the step so a dropped frame never makes the strip jump.
    const dt = Math.min(delta, 50) / 1000;
    const speed = width * 0.056 * (1 + Math.abs(boost));
    offset.current = (((offset.current + heading.current * speed * dt) % width) + width) % width;
    el.style.transform = `translate3d(${-(width + offset.current)}px, 0, 0)`;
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
      <div className="fx-marquee-track" ref={track}>
        {strip}
        {strip}
        {strip}
        {strip}
      </div>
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
