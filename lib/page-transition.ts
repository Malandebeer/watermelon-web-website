type Push = (href: string) => void;

let settle: (() => void) | null = null;

/** Called once the new route has rendered, so the transition can play in. */
export function pageTransitionReady() {
  const done = settle;
  settle = null;
  done?.();
}

/**
 * Navigate with a soft blur cross-fade (see globals.css). Falls back to a plain
 * navigation when the browser lacks View Transitions or the visitor prefers
 * reduced motion.
 */
export function navigateWithTransition(push: Push, href: string) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof document.startViewTransition !== "function") {
    push(href);
    return;
  }
  settle?.();
  document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, 1500);
        settle = () => {
          clearTimeout(timer);
          resolve();
        };
        push(href);
      }),
  );
}
