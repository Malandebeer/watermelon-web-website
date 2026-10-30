"use client";

import { useRef, type RefObject } from "react";
import { gsap, motion, useGSAP } from "@/lib/motion";

export function useFormMotion(
  root: RefObject<HTMLFormElement | null>,
  feedbackKey: string,
  selection: string,
) {
  const previousSelection = useRef(selection);
  useGSAP(
    () => {
      const changed = previousSelection.current !== selection;
      previousSelection.current = selection;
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
        const check = root.current?.querySelectorAll(
          'input:checked + span [data-choice-mark], [aria-pressed="true"] [data-choice-mark]',
        );
        if (changed && check?.length)
          gsap.fromTo(
            check,
            { opacity: 0, x: -4 },
            {
              opacity: 1,
              x: 0,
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
      dependencies: [feedbackKey, selection],
      revertOnUpdate: true,
    },
  );
}
