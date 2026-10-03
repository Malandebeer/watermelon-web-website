"use client";

import { Fragment, useEffect, useRef } from "react";

type ProximityHeadingProps = {
  text: string;
  id?: string;
  className?: string;
  /** Pixel radius of the pointer's influence. */
  radius?: number;
  minWeight?: number;
  maxWeight?: number;
};

/**
 * A heading whose letters swell in weight, rise and blush toward the melon
 * red as the pointer passes near them, using the variable weight axis of the
 * site font. Letter positions are measured at rest so the effect never chases
 * its own layout shifts.
 */
export function ProximityHeading({
  text,
  id,
  className,
  radius = 260,
  minWeight = 600,
  maxWeight = 900,
}: ProximityHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = ref.current;
    if (!heading) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reduce.matches || !finePointer.matches) return;

    const letters = Array.from(heading.querySelectorAll<HTMLElement>("[data-letter]"));
    // Centres relative to the heading's top-left corner, measured at min weight.
    let centres: { x: number; y: number }[] = [];
    let inView = false;
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    const weights = letters.map(() => minWeight);

    function measure() {
      if (!heading) return;
      letters.forEach((letter) => {
        letter.style.fontWeight = "";
        letter.style.transform = "";
      });
      weights.fill(minWeight);
      const base = heading.getBoundingClientRect();
      centres = letters.map((letter) => {
        const rect = letter.getBoundingClientRect();
        return { x: rect.left - base.left + rect.width / 2, y: rect.top - base.top + rect.height / 2 };
      });
    }

    function render() {
      frame = 0;
      if (!heading) return;
      const base = heading.getBoundingClientRect();
      let moving = false;
      letters.forEach((letter, index) => {
        let target = minWeight;
        if (pointer) {
          const dx = pointer.x - (base.left + centres[index].x);
          const dy = pointer.y - (base.top + centres[index].y);
          const falloff = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
          // Smoothstep keeps the edge of the influence soft.
          target = minWeight + (maxWeight - minWeight) * falloff * falloff * (3 - 2 * falloff);
        }
        const next = weights[index] + (target - weights[index]) * 0.22;
        weights[index] = Math.abs(target - next) < 1 ? target : next;
        if (weights[index] !== target) moving = true;
        const amount = (weights[index] - minWeight) / (maxWeight - minWeight);
        letter.style.fontWeight = String(Math.round(weights[index]));
        letter.style.transform = amount > 0.01 ? `translateY(${(-amount * 0.09).toFixed(3)}em)` : "";
        letter.style.setProperty("--heat", amount.toFixed(3));
      });
      if (moving) frame = requestAnimationFrame(render);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }

    function onMove(event: PointerEvent) {
      if (!inView) return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }

    function onLeave() {
      pointer = null;
      schedule();
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) onLeave();
    });
    const resizeObserver = new ResizeObserver(() => {
      if (!pointer) measure();
    });

    document.fonts?.ready.then(measure);
    measure();
    observer.observe(heading);
    resizeObserver.observe(heading);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [maxWeight, minWeight, radius]);

  const words = text.split(" ");

  return (
    <h2 ref={ref} id={id} className={className} aria-label={text}>
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          {wordIndex > 0 ? " " : null}
          <span aria-hidden="true" className="fx-proximity-word">
            {Array.from(word).map((char, charIndex) => (
              <span key={charIndex} data-letter="">
                {char}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </h2>
  );
}
