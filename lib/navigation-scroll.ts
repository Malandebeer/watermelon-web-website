import type { MouseEvent } from "react";

/** Transition to the section while retaining the document's real scroll position. */
export function navigateToSection(event: MouseEvent<HTMLAnchorElement>, href: string, delay = 0, navigateHome?: () => void) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(href, window.location.href);
  if (url.origin !== location.origin) return;
  if (url.pathname !== location.pathname) {
    if (url.pathname !== "/" || url.hash || !navigateHome) return;
    event.preventDefault();
    window.setTimeout(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || !document.startViewTransition) {
        navigateHome();
        return;
      }
      const main = document.querySelector("main");
      const exit = main?.animate(
        [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.98)" }],
        { duration: 220, easing: "ease-in", fill: "forwards" },
      );
      void (exit?.finished ?? Promise.resolve()).then(() => {
        navigateHome();
        const started = performance.now();
        const check = () => {
          if (location.pathname === "/") {
            requestAnimationFrame(() => {
              document.querySelector("main")?.animate(
                [{ opacity: 0, transform: "translateY(20px) scale(1.02)" }, { opacity: 1, transform: "none" }],
                { duration: 600, easing: "cubic-bezier(.16,1,.3,1)" },
              );
              exit?.cancel();
            });
          } else if (performance.now() - started < 3000) requestAnimationFrame(check);
          else exit?.cancel();
        };
        check();
      });
    }, delay);
    return;
  }
  const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
  if (url.hash && !target) return;
  event.preventDefault();
  const about = document.getElementById("about");
  about?.classList.remove("navigation-revealed");
  if (url.hash === "#about" && about) {
    about.classList.add("navigation-revealed");
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        const leaveObserver = new IntersectionObserver((changes) => {
          if (changes.every((entry) => !entry.isIntersecting)) {
            about.classList.remove("navigation-revealed");
            leaveObserver.disconnect();
          }
        });
        leaveObserver.observe(about);
      }
    });
    observer.observe(about);
  }
  if (location.hash !== url.hash) history.pushState(null, "", url.pathname + url.search + url.hash);
  window.setTimeout(() => {
    const go = () => {
      const margin = target ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0;
      window.scrollTo({ top: target ? window.scrollY + target.getBoundingClientRect().top - margin : 0, behavior: "instant" });
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !document.startViewTransition) go();
    else document.startViewTransition(go);
  }, delay);
}
