"use client";

import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import { gsap, motion, useGSAP } from "@/lib/motion";

/** Native semantics and no-JS behavior, with interruptible measured expansion. */
export function MotionDetails({
  children,
  initiallyOpen = false,
  className,
}: {
  children: ReactNode;
  initiallyOpen?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const expanded = useRef(initiallyOpen);
  const { contextSafe } = useGSAP({ scope: ref });

  useEffect(() => {
    const preference = matchMedia(motion.query);
    const finish = () => {
      if (!preference.matches) animation.current?.progress(1);
    };
    preference.addEventListener("change", finish);
    return () => preference.removeEventListener("change", finish);
  }, []);

  const toggle = (event: MouseEvent<HTMLDetailsElement>) =>
    contextSafe(() => {
      const summary = (event.target as HTMLElement).closest("summary");
      const node = ref.current;
      if (!node || summary?.parentElement !== node) return;
      event.preventDefault();
      const from = node.getBoundingClientRect().height;
      animation.current?.kill();
      expanded.current = !expanded.current;
      const icon = summary.querySelector("svg");
      const body = summary.nextElementSibling as HTMLElement | null;
      const finish = () => {
        node.open = expanded.current;
        gsap.set(node, { clearProps: "height,overflow" });
        if (body) {
          body.inert = !expanded.current;
          gsap.set(body, { clearProps: "opacity,transform" });
        }
        document.dispatchEvent(new Event("disclosure-settled"));
      };
      if (!matchMedia(motion.query).matches) {
        if (icon) gsap.set(icon, { rotation: expanded.current ? 45 : 0 });
        finish();
        return;
      }
      const wasOpen = node.open;
      if (icon)
        gsap.set(icon, { rotation: gsap.getProperty(icon, "rotation") });
      node.open = true;
      node.style.height = "auto";
      const style = getComputedStyle(node);
      const edges =
        parseFloat(style.borderTopWidth) +
        parseFloat(style.borderBottomWidth) +
        parseFloat(style.paddingTop) +
        parseFloat(style.paddingBottom);
      const to = expanded.current
        ? node.getBoundingClientRect().height
        : summary.getBoundingClientRect().height + edges;
      if (body) body.inert = !expanded.current;
      gsap.set(node, { height: from, overflow: "clip" });
      const timeline = gsap.timeline({
        defaults: { duration: motion.disclosure, ease: "power2.inOut" },
        onComplete: finish,
      });
      animation.current = timeline;
      timeline.to(node, { height: to }, 0);
      if (icon) timeline.to(icon, { rotation: expanded.current ? 45 : 0 }, 0);
      if (body) {
        if (!wasOpen) gsap.set(body, { opacity: 0.7, y: -4 });
        timeline.to(
          body,
          { opacity: expanded.current ? 1 : 0.7, y: expanded.current ? 0 : -4 },
          0,
        );
      }
    })();
  return (
    <details
      ref={ref}
      className={className}
      open={initiallyOpen}
      onClick={toggle}
      data-gsap-disclosure
    >
      {children}
    </details>
  );
}
