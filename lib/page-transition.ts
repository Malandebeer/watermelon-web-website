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
  document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        let frame = 0;
        let done = false;
        let changed = false;
        // vinext swaps the DOM first and updates the URL after, so wait for both.
        const observer = new MutationObserver(() => {
          changed = true;
        });
        const check = () => {
          // Rendering is paused during the transition's update, so animation
          // frames never fire here: poll with timers instead.
          if (changed && location.pathname === target) frame = window.setTimeout(finish, 30);
          else frame = window.setTimeout(check, 16);
        };
        const finish = () => {
          if (done) return;
          done = true;
          // Snapshot the new page from its top, never mid-way or at its footer.
          // For section links, land on the section before the reveal so the
          // page never jumps after it has faded in.
          const root = document.documentElement;
          const previous = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          const id = decodeURIComponent(location.hash.slice(1));
          const section = id ? document.getElementById(id) : null;
          if (section) {
            const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
            window.scrollTo(0, window.scrollY + section.getBoundingClientRect().top - margin);
          } else if (!id) window.scrollTo(0, 0);
          root.style.scrollBehavior = previous;
          observer.disconnect();
          clearTimeout(frame);
          clearTimeout(timer);
          settle = null;
          resolve();
        };
        const timer = setTimeout(finish, 1200);
        settle = finish;
        observer.observe(document.body, { childList: true, subtree: true });
        push(href);
        frame = window.setTimeout(check, 16);
      }),
  );
}
