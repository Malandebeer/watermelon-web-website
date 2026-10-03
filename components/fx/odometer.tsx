"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Text whose digits roll up into place, slot-machine style, the first time it
 * scrolls into view. Non-digits sit still. Screen readers get the plain value.
 */
export function Odometer({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.dataset.armed = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  let digitIndex = 0;
  return (
    <span ref={ref} className={`fx-odo ${className ?? ""}`} data-shown={shown || undefined}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="fx-odo-row">
        {Array.from(value).map((char, index) => {
          if (!/\d/.test(char)) return <span key={index}>{char}</span>;
          const digit = Number(char);
          const order = digitIndex++;
          return (
            <span key={index} className="fx-odo-digit" style={{ "--d": digit, "--o": order } as CSSProperties}>
              <span className="fx-odo-reel">
                {/* Two full turns before landing, so every digit visibly spins. */}
                {Array.from({ length: 20 + digit + 1 }, (_, n) => (
                  <span key={n}>{n % 10}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
