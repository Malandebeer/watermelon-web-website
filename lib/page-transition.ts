type Push = (href: string) => void;

const PAGE = "#main, #main ~ footer";
const OUT = { duration: 190, easing: "cubic-bezier(0.4, 0, 1, 1)" };
const IN = { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
const blurred = { opacity: 0, filter: "blur(10px)" };
const clear = { opacity: 1, filter: "blur(0px)" };

let current = 0;
const seen = new Set<string>();

/** The source file behind an image, whichever resized variant was picked. */
function imageKey(image: HTMLImageElement) {
  const url = new URL(image.getAttribute("src") ?? "", location.href);
  return url.searchParams.get("url") ?? url.pathname;
}

/** Remember which images have loaded so a return visit can show them at once. */
function rememberImages() {
  for (const image of document.querySelectorAll<HTMLImageElement>("img"))
    if (image.complete && image.naturalWidth) seen.add(imageKey(image));
}

const pageParts = () => Array.from(document.querySelectorAll<HTMLElement>(PAGE));

/**
 * Navigate with a soft blur: the page starts blurring out the moment it is
 * clicked while the next page loads underneath, then the new page focuses in.
 * Only the page content moves; the header stays put. Falls back to a plain
 * navigation for reduced motion or browsers without Web Animations.
 */
export function navigateWithTransition(push: Push, href: string) {
  const before = document.getElementById("main");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !before || typeof before.animate !== "function") {
    push(href);
    return;
  }
  const run = ++current;
  rememberImages();
  const target = new URL(href, location.href).pathname;
  const root = document.documentElement;

  const leaving = pageParts().map((part) =>
    part.animate([{ ...clear, transform: "translateY(0)" }, { ...blurred, transform: "translateY(-6px)" }], {
      ...OUT,
      fill: "forwards",
    }),
  );
  // Anything the new route renders stays hidden until it is ready to fade in.
  root.dataset.pageLeaving = "";

  const faded = Promise.all(leaving.map((animation) => animation.finished.catch(() => undefined)));
  const arrived = new Promise<void>((resolve) => {
    const started = performance.now();
    const check = () => {
      const now = document.getElementById("main");
      if ((location.pathname === target && now && now !== before) || performance.now() - started > 2500) resolve();
      else setTimeout(check, 16);
    };
    check();
  });
  push(href);

  Promise.all([faded, arrived])
    .then(() => {
      place();
      return waitForImages();
    })
    .then(() => {
      if (run !== current) return;
      const parts = pageParts();
      for (const part of parts) part.getAnimations().forEach((animation) => animation.cancel());
      delete root.dataset.pageLeaving;
      // Images seen before come straight from the cache: show them right away
      // instead of waiting to scroll near them.
      for (const image of document.querySelectorAll<HTMLImageElement>('#main img[loading="lazy"], #main ~ footer img[loading="lazy"]'))
        if (seen.has(imageKey(image))) image.loading = "eager";
      for (const part of parts)
        part.animate([{ ...blurred, transform: "translateY(10px)" }, { ...clear, transform: "translateY(0)" }], {
          ...IN,
          fill: "backwards",
        });
    });
}

/** Land at the top, or on the linked section, before the new page appears. */
function place() {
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
}

/** Briefly wait for first-screen images so they don't pop in after the fade. */
function waitForImages(): Promise<void> {
  const fold = window.innerHeight * 1.2;
  const images = Array.from(document.querySelectorAll<HTMLImageElement>("#main img")).filter((image) => {
    const box = image.getBoundingClientRect();
    return box.width > 0 && box.top < fold;
  });
  const decoding = images.map((image) => {
    image.loading = "eager";
    return image.decode().catch(() => undefined);
  });
  return Promise.race([
    Promise.all(decoding).then(() => undefined),
    new Promise<void>((resolve) => setTimeout(resolve, 350)),
  ]);
}
