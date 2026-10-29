"use client";

import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";

/** Native disclosure with interruptible height motion and a no-JS fallback. */
export function MotionDetails({ children, initiallyOpen = false }: { children: ReactNode; initiallyOpen?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const animation = useRef<Animation | null>(null);
  const expanded = useRef(initiallyOpen);
  useEffect(() => () => animation.current?.cancel(), []);

  function toggle(event: MouseEvent<HTMLDetailsElement>) {
    const summary = (event.target as HTMLElement).closest("summary");
    const node = ref.current;
    if (!node || summary?.parentElement !== node) return;
    event.preventDefault();
    const from = node.getBoundingClientRect().height;
    animation.current?.cancel();
    expanded.current = !expanded.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.open = expanded.current;
      return;
    }
    node.open = true;
    const style = getComputedStyle(node);
    const borders = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    const to = expanded.current
      ? node.getBoundingClientRect().height
      : summary.getBoundingClientRect().height + borders;
    const next = node.animate([{ height: `${from}px` }, { height: `${to}px` }], {
      duration: 280, easing: "cubic-bezier(.22,.61,.36,1)",
    });
    animation.current = next;
    next.onfinish = () => {
      node.open = expanded.current;
      animation.current = null;
    };
  }
  return <details ref={ref} open={initiallyOpen} onClick={toggle}>{children}</details>;
}
