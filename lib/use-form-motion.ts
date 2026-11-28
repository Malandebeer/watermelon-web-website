"use client";

import type { RefObject } from "react";
import { gsap, motion, useGSAP } from "@/lib/motion";

export function useFormMotion(
  root: RefObject<HTMLFormElement | null>,
  feedbackKey: string,
) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(motion.query, () => {
        const alerts = root.current?.querySelectorAll('[role="alert"]');
        if (alerts?.length)
          gsap.fromTo(
            alerts,
            { opacity: 0.75, y: 3 },
            {
              opacity: 1,
              y: 0,
              duration: 0.2,
              ease: motion.enter,
              clearProps: "opacity,transform",
            },
          );
      });
      return () => media.revert();
    },
    {
      scope: root,
      dependencies: [feedbackKey],
      revertOnUpdate: true,
    },
  );
}
