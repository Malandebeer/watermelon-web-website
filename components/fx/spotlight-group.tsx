"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

const MAX_TILT = 9;

/**
 * One light shared by a row of cards: every `[data-spotlight]` child gets
 * `--spot-x`/`--spot-y` relative to its own box, so the glow on each card's
 * border lines up with the pointer even when it's over a neighbour. The card
 * under the pointer also tilts toward it in 3D (`--rx`/`--ry`).
 * The look is drawn in CSS (.fx-spotlight) and only on fine pointers.
 */
export function SpotlightGroup({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function cards() {
    return Array.from(ref.current?.querySelectorAll<HTMLElement>("[data-spotlight]") ?? []);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cards().forEach((card) => {
        // Measure without the tilt so the light doesn't wobble with it.
        const rect = card.offsetParent ? untransformedRect(card) : card.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        card.style.setProperty("--spot-x", `${x}px`);
        card.style.setProperty("--spot-y", `${y}px`);
        const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
        if (inside && !reduce) {
          card.style.setProperty("--ry", `${((x / rect.width - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
          card.style.setProperty("--rx", `${((0.5 - y / rect.height) * 2 * MAX_TILT).toFixed(2)}deg`);
          card.dataset.tilting = "";
        } else {
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
          delete card.dataset.tilting;
        }
      });
    });
  }

  function onPointerLeave() {
    cancelAnimationFrame(frame.current);
    cards().forEach((card) => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      delete card.dataset.tilting;
    });
  }

  return (
    <div
      ref={ref}
      className={`fx-spotlight-group ${className ?? ""}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </div>
  );
}

function untransformedRect(element: HTMLElement) {
  const parent = (element.offsetParent as HTMLElement).getBoundingClientRect();
  return {
    left: parent.left + element.offsetLeft,
    top: parent.top + element.offsetTop,
    width: element.offsetWidth,
    height: element.offsetHeight,
  };
}
