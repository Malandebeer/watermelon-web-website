"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * One light shared by a row of cards: every `[data-spotlight]` child gets
 * `--spot-x`/`--spot-y` relative to its own box, so the glow on each card's
 * border lines up with the pointer even when it's over a neighbour.
 * The glow itself is drawn in CSS (.fx-spotlight) and only on fine pointers.
 */
export function SpotlightGroup({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const cards = ref.current?.querySelectorAll<HTMLElement>("[data-spotlight]");
      cards?.forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${clientY - rect.top}px`);
      });
    });
  }

  return (
    <div ref={ref} className={`fx-spotlight-group ${className ?? ""}`} onPointerMove={onPointerMove}>
      {children}
    </div>
  );
}
