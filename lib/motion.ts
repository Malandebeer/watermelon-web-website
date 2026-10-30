"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };
export const motion = {
  feedback: 0.2,
  disclosure: 0.28,
  enter: "power3.out",
  exit: "power2.in",
  query: "(prefers-reduced-motion: no-preference)",
} as const;
