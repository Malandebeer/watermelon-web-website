"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { SpeedInsights as VercelSpeedInsights } from "@vercel/speed-insights/next";

/**
 * Vercel Speed Insights for App Router.
 * sampleRate=1 so hobby traffic still reports.
 * Route is tracked via the Next.js integration (pathname).
 */
export function SpeedInsights() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Nudge a re-render on navigation so the SI script sees route changes.
  useEffect(() => {
    // Intentionally empty — dependency on pathname/searchParams is enough
    // for the Next.js SpeedInsights component's internal route tracking.
  }, [pathname, searchParams]);

  return (
    <VercelSpeedInsights
      sampleRate={1}
      // Helps when testing locally against production-like behavior
      debug={process.env.NODE_ENV === "development"}
    />
  );
}
