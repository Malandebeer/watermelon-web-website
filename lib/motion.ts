"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(
    useGSAP,
    CustomEase,
    Flip,
    ScrollToPlugin,
    ScrollTrigger,
    SplitText,
  );
  // Mobile address bars resizing the viewport shouldn't re-run every trigger.
  ScrollTrigger.config({ ignoreMobileResize: true });

  // The brand's natural deceleration, shared with CSS `--ease` (BRAND.md).
  CustomEase.create("brand", "0.16, 1, 0.3, 1");
}

export { Flip, gsap, ScrollTrigger, SplitText, useGSAP };
export const motion = {
  feedback: 0.2,
  disclosure: 0.28,
  heading: 0.36,
  image: 0.5,
  glide: 0.6,
  enter: "brand",
  exit: "power2.in",
  query: "(prefers-reduced-motion: no-preference)",
} as const;
