type Push = (href: string) => void;

let settle: (() => void) | null = null;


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
  const target = new URL(href, location.href).pathname;
  const main = () => document.getElementById("main");
  const before = main();
  const beforeFirst = before?.firstElementChild ?? null;
  document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        let frame = 0;
        const finish = () => {
          cancelAnimationFrame(frame);
          clearTimeout(timer);
          settle = null;
          resolve();
        };
        // Only reveal once the page that was clicked has really rendered, so
        // the old page never flashes un-blurred in between.
        const check = () => {
          const now = main();
          const swapped = now !== before || now?.firstElementChild !== beforeFirst;
          if (location.pathname === target && swapped)
            frame = requestAnimationFrame(() => requestAnimationFrame(finish));
          else frame = requestAnimationFrame(check);
        };
        const timer = setTimeout(finish, 3000);
        settle = finish;
        push(href);
        frame = requestAnimationFrame(check);
      }),
  );
}
