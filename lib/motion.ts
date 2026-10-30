"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, CustomEase, ScrollTrigger, SplitText);

// The brand's natural deceleration, shared with CSS `--ease` (BRAND.md).
CustomEase.create("brand", "0.16, 1, 0.3, 1");

export { gsap, ScrollTrigger, SplitText, useGSAP };
export const motion = {
  feedback: 0.2,
  disclosure: 0.28,
  heading: 0.36,
  image: 0.5,
  enter: "brand",
  exit: "power2.in",
  query: "(prefers-reduced-motion: no-preference)",
} as const;
