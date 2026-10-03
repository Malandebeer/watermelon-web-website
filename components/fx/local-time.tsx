"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-ZA", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Africa/Johannesburg",
});

/** The studio's local time, with a blinking colon. Renders a stable placeholder on the server. */
export function LocalTime({ className }: { className?: string }) {
  const [parts, setParts] = useState<[string, string] | null>(null);

  useEffect(() => {
    function update() {
      const [hours, minutes] = formatter.format(new Date()).split(":");
      setParts([hours, minutes]);
    }
    update();
    const interval = window.setInterval(update, 10_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className={`fx-time ${className ?? ""}`}>
      <span className="fx-time-dot" aria-hidden="true" />
      <span>
        Local time{" "}
        <time suppressHydrationWarning>
          {parts ? parts[0] : "--"}
          <span className="fx-time-colon">:</span>
          {parts ? parts[1] : "--"}
        </time>{" "}
        SAST
      </span>
    </span>
  );
}
