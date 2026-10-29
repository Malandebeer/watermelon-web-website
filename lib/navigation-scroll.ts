import type { MouseEvent } from "react";

/** Use the browser's scroll animation; never capture and animate the whole page. */
export function navigateToSection(event: MouseEvent<HTMLAnchorElement>, href: string, delay = 0, navigateHome?: () => void) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(href, window.location.href);
  if (url.origin !== location.origin) return;
  if (url.pathname !== location.pathname) {
    if (url.pathname !== "/" || url.hash || !navigateHome) return;
    event.preventDefault();
    window.setTimeout(navigateHome, delay);
    return;
  }
  const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
  if (url.hash && !target) return;
  event.preventDefault();
  if (location.hash !== url.hash) history.pushState(null, "", url.pathname + url.search + url.hash);
  window.setTimeout(() => {
    const margin = target ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0;
    window.scrollTo({
      top: target ? window.scrollY + target.getBoundingClientRect().top - margin : 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
    if (target && event.detail === 0) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  }, delay);
}
