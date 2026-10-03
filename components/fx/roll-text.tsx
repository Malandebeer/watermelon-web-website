import type { CSSProperties } from "react";

/**
 * Button label that rolls up on hover or keyboard focus: each letter of the
 * visible copy slides out of a one-line mask while an identical copy rolls in
 * from below, staggered left to right. Pure CSS (.fx-roll in globals.css).
 * Assistive tech reads the plain label only.
 */
export function RollText({ children }: { children: string }) {
  const letters = Array.from(children);
  const line = letters.map((char, index) => (
    <span key={index} style={{ "--i": index } as CSSProperties}>
      {char}
    </span>
  ));

  return (
    <span className="fx-roll">
      <span className="sr-only">{children}</span>
      <span className="fx-roll-line" aria-hidden="true">
        {line}
      </span>
      <span className="fx-roll-line" aria-hidden="true">
        {line}
      </span>
    </span>
  );
}
