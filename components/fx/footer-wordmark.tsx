"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Oversized wordmark at the foot of every page. Letters rise into place in a
 * stagger the first time it scrolls into view, and each one hops on hover.
 * Decorative only: the footer already names the studio.
 */
export function FooterWordmark({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // Letters only start hidden once JS is running, so the mark never goes missing.
    element.dataset.armed = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fx-wordmark ${className ?? ""}`}
      data-shown={shown || undefined}
      aria-hidden="true"
    >
      {Array.from(text).map((char, index) => (
        <span key={index} className="fx-wordmark-letter" style={{ "--i": index } as CSSProperties}>
          <span>{char === " " ? " " : char}</span>
        </span>
      ))}
    </div>
  );
}
