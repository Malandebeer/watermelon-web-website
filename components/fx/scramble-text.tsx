"use client";

import { useEffect, useRef, useState } from "react";

// The same glyph ramp the hero melon is drawn with.
const GLYPHS = ".:+*oxO08@";
const DURATION = 520;

type ScrambleTextProps = {
  text: string;
  className?: string;
};

/**
 * Decodes its text left to right through ASCII glyphs whenever the closest
 * link or button is hovered or focused. Use with a monospace font so the
 * width never changes. Screen readers only ever get the real text.
 */
export function ScrambleText({ text, className }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const element = ref.current;
    const trigger = element?.closest("a, button");
    if (!element || !trigger) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start = 0;

    function step(now: number) {
      if (!start) start = now;
      const progress = Math.min(1, (now - start) / DURATION);
      const settled = Math.floor(progress * text.length);
      let next = "";
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (i < settled || char === "." || char === " " || char === "-") next += char;
        else next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setDisplay(next);
      if (progress < 1) frame = requestAnimationFrame(step);
      else frame = 0;
    }

    function run() {
      if (media.matches || frame) return;
      start = 0;
      frame = requestAnimationFrame(step);
    }

    trigger.addEventListener("pointerenter", run);
    trigger.addEventListener("focus", run);
    return () => {
      cancelAnimationFrame(frame);
      trigger.removeEventListener("pointerenter", run);
      trigger.removeEventListener("focus", run);
    };
  }, [text]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
