"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { gsap, motion, useGSAP } from "@/lib/motion";
import { Logo } from "@/components/logo";
import { navigateToSection } from "@/lib/navigation-scroll";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

/** Full pages, each with a line that says what the visitor will find there. */
const pages = [
  { label: "Work", href: "/work", note: "Recent websites and case studies" },
  { label: "Services", href: "/services", note: "Websites, redesigns and web apps" },
  { label: "Pricing", href: "/pricing", note: "Monthly plans and quotes" },
  { label: "About", href: "/about", note: "Who you’ll work with" },
] as const;

type Props = {
  ctaHref: string;
  ctaLabel: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * Mobile menu: the header stays where it is and a sheet unfolds beneath it on
 * the page's own surface. Native <dialog> keeps focus, Escape and the
 * backdrop behaviour; the sheet repeats the header row so nothing jumps.
 */
export function SiteHeaderMenu({ ctaHref, ctaLabel, open, onOpenChange }: Props) {
  const id = useId();
  const router = useRouter();
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const savedOverflow = useRef<string | null>(null);
  const nextAction = useRef<(() => void) | null>(null);

  const release = useCallback((restoreFocus: boolean) => {
    animation.current?.kill();
    if (dialog.current?.open) dialog.current.close();
    if (savedOverflow.current !== null) {
      document.body.style.overflow = savedOverflow.current;
      savedOverflow.current = null;
    }
    if (restoreFocus && trigger.current?.getClientRects().length)
      trigger.current.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
  }, []);

  useGSAP(
    () => {
      const sheet = dialog.current;
      const card = panel.current;
      const veil = scrim.current;
      if (!sheet || !card || !veil) return;
      const preference = matchMedia(motion.query);
      const items = card.querySelectorAll("[data-menu-item]");
      // Transform and opacity only: both run on the compositor, so the frosted
      // card stays at 60fps+ even with its backdrop blur.
      const hidden = { opacity: 0, scale: 0.55, y: -40, rotationX: -32, rotationZ: 3 };
      animation.current?.kill();

      if (open) {
        const alreadyOpen = sheet.open;
        if (!alreadyOpen) {
          savedOverflow.current = document.body.style.overflow;
          sheet.showModal();
          document.body.style.overflow = "hidden";
        }
        requestAnimationFrame(() => {
          if (sheet.open) sheet.dataset.state = "open";
        });
        if (!preference.matches) {
          gsap.set([card, veil, ...items], { clearProps: "transform,opacity" });
          return;
        }
        if (!alreadyOpen) {
          gsap.set(card, { ...hidden, transformOrigin: "88% 0%", transformPerspective: 900, force3D: true });
          gsap.set(veil, { opacity: 0 });
          gsap.set(items, { opacity: 0, y: 28, x: 24, rotationZ: 2.5, scale: 0.94 });
        }
        animation.current = gsap
          .timeline()
          .to(veil, { opacity: 1, duration: 0.5, ease: "power2.out" }, 0)
          .to(card, { opacity: 1, duration: 0.22, ease: "power1.out" }, 0)
          .to(card, { scale: 1, y: 0, rotationX: 0, rotationZ: 0, duration: 1.05, ease: "elastic.out(1.15, 0.55)" }, 0)
          .to(
            items,
            { opacity: 1, y: 0, x: 0, rotationZ: 0, scale: 1, duration: 0.8, stagger: 0.06, ease: "back.out(2.2)", clearProps: "transform,opacity" },
            0.12,
          );
      } else if (sheet.open) {
        const finish = () => {
          const action = nextAction.current;
          nextAction.current = null;
          release(!action);
          gsap.set([card, veil, ...items], { clearProps: "transform,opacity" });
          if (action) requestAnimationFrame(action);
        };
        sheet.dataset.state = "closing";
        if (!preference.matches) {
          finish();
          return;
        }
        animation.current = gsap
          .timeline({ onComplete: finish })
          .to(items, { opacity: 0, y: -6, duration: 0.14, stagger: { each: 0.02, from: "end" }, ease: "power2.in" }, 0)
          .to(card, { ...hidden, scale: 0.7, duration: 0.38, ease: "back.in(1.6)" }, 0.06)
          .to(veil, { opacity: 0, duration: 0.3, ease: "power2.in" }, 0.06);
      }
    },
    { dependencies: [open, release], scope: dialog },
  );

  useEffect(() => {
    const preference = matchMedia(motion.query);
    const settle = () => {
      if (!preference.matches) animation.current?.progress(1);
    };
    preference.addEventListener("change", settle);
    const query = matchMedia("(min-width: 900px)");
    const close = () => {
      if (!query.matches) return;
      nextAction.current = null;
      release(false);
      onOpenChange(false);
    };
    query.addEventListener("change", close);
    return () => {
      preference.removeEventListener("change", settle);
      query.removeEventListener("change", close);
      release(false);
    };
  }, [onOpenChange, release]);

  function dismiss() {
    nextAction.current = null;
    onOpenChange(false);
  }
  function cycleFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey)
      return;
    const controls = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        "a[href], button:not(:disabled)",
      ),
    ).filter(
      (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
    );
    if (!controls.length) return;
    const current = controls.indexOf(document.activeElement as HTMLElement);
    const next =
      (current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
    event.preventDefault();
    controls[next].focus();
  }
  function navigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    nextAction.current = () => {
      const url = new URL(href, location.href);
      if (url.pathname === location.pathname) navigateToSection(event, href);
      else router.push(href);
    };
    onOpenChange(false);
  }

  return (
    <div className={styles.mobileRoot}>
      <button
        type="button"
        ref={trigger}
        className={styles.menuButton}
        onClick={() => onOpenChange(true)}
        aria-expanded={open}
        aria-controls={id}
      >
        <span>Menu</span>
        <span className={styles.menuGlyph} aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
      <dialog
        ref={dialog}
        id={id}
        className={styles.sheet}
        aria-label="Site menu"
        onKeyDown={cycleFocus}
        onCancel={(event) => {
          event.preventDefault();
          dismiss();
        }}
      >
        <div
          ref={scrim}
          className={styles.sheetScrim}
          aria-hidden="true"
          onClick={dismiss}
        />
        <div ref={panel} className={styles.sheetPanel} tabIndex={-1} autoFocus>
          <div className={styles.sheetHeader}>
            <Link
              href="/"
              className={styles.brand}
              aria-label="Watermelon Web home"
              onClick={(event) => navigate(event, "/")}
            >
              <Logo size={60} title="" className={styles.brandMark} flush />
              <span translate="no" className={styles.brandText}>
                watermelon web
              </span>
            </Link>
            <button
              type="button"
              className={styles.menuButton}
              onClick={dismiss}
              aria-expanded="true"
              aria-controls={id}
            >
              <span>Close</span>
              <span
                className={`${styles.menuGlyph} ${styles.closeGlyph}`}
                aria-hidden="true"
              >
                <i />
                <i />
              </span>
            </button>
          </div>
          <div className={styles.sheetBody}>
            <nav aria-label="Mobile navigation">
              <ul className={styles.sheetLinks} role="list">
                {pages.map((page) => (
                  <li key={page.href} data-menu-item>
                    <Link
                      href={page.href}
                      aria-current={pathname === page.href ? "page" : undefined}
                      onClick={(event) => navigate(event, page.href)}
                    >
                      <span className={styles.sheetLabel}>{page.label}</span>
                      <span className={styles.sheetNote}>{page.note}</span>
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className={styles.sheetClient} data-menu-item>
              <p id={`${id}-client`}>Already a client?</p>
              <ul role="list" aria-labelledby={`${id}-client`}>
                <li>
                  <a href={siteContent.paymentHref}>
                    Pay an invoice <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={siteContent.contact.emailHref}>
                    {siteContent.contact.emailLabel} <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteContent.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {siteContent.contact.whatsappLabel}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
            <Link
              href={ctaHref}
              className={styles.sheetCta}
              onClick={(event) => navigate(event, ctaHref)}
              data-menu-item
            >
              {ctaLabel}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </dialog>
    </div>
  );
}
