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
import { Logo } from "@/components/logo";
import { useRouter } from "next/navigation";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { navigateToSection } from "@/lib/navigation-scroll";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

type Props = {
  navigation: readonly { label: string; href: string }[];
  ctaHref: string;
  ctaLabel: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SiteHeaderMenu({
  navigation,
  ctaHref,
  ctaLabel,
  open,
  onOpenChange,
}: Props) {
  const id = useId();
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const animations = useRef<Animation[]>([]);
  const savedOverflow = useRef<string | null>(null);
  const nextAction = useRef<(() => void) | null>(null);

  const release = useCallback((restoreFocus: boolean) => {
    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];
    if (dialog.current?.open) dialog.current.close();
    if (savedOverflow.current !== null) {
      document.body.style.overflow = savedOverflow.current;
      savedOverflow.current = null;
    }
    if (restoreFocus && trigger.current?.getClientRects().length)
      trigger.current.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const sheet = dialog.current;
    const card = panel.current;
    const veil = scrim.current;
    if (!sheet || !card || !veil) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Read the current frame first so a quick reversal never snaps to an endpoint.
    const current = {
      opacity: getComputedStyle(card).opacity,
      transform: getComputedStyle(card).transform,
    };
    const veilOpacity = getComputedStyle(veil).opacity;
    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];

    if (open) {
      const alreadyOpen = sheet.open;
      if (!alreadyOpen) {
        savedOverflow.current = document.body.style.overflow;
        sheet.showModal();
        document.body.style.overflow = "hidden";
      }
      sheet.dataset.state = reduce ? "open" : "opening";
      if (reduce) return;
      const arrival = card.animate(
        [
          alreadyOpen
            ? current
            : { opacity: 0, transform: "translateY(-18px) scale(.97)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" },
      );
      arrival.onfinish = () => {
        sheet.dataset.state = "open";
      };
      animations.current.push(
        arrival,
        veil.animate(
          [{ opacity: alreadyOpen ? veilOpacity : 0 }, { opacity: 1 }],
          { duration: 240, easing: "ease-out" },
        ),
      );
      card
        .querySelectorAll<HTMLElement>("[data-menu-item]")
        .forEach((item, index) => {
          animations.current.push(
            item.animate(
              [
                { opacity: 0.2, transform: "translateY(12px)" },
                { opacity: 1, transform: "none" },
              ],
              {
                duration: 360,
                delay: 50 + Math.min(index, 4) * 35,
                easing: "cubic-bezier(.16,1,.3,1)",
                fill: "backwards",
              },
            ),
          );
        });
    } else if (sheet.open) {
      const finish = () => {
        const action = nextAction.current;
        nextAction.current = null;
        release(!action);
        if (action) requestAnimationFrame(action);
      };
      sheet.dataset.state = "closing";
      if (reduce) {
        finish();
        return;
      }
      const departure = card.animate(
        [current, { opacity: 0, transform: "translateY(-10px) scale(.985)" }],
        { duration: 180, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" },
      );
      departure.onfinish = finish;
      animations.current.push(
        departure,
        veil.animate([{ opacity: veilOpacity }, { opacity: 0 }], {
          duration: 180,
          fill: "forwards",
        }),
      );
    }
  }, [open, release]);

  useEffect(() => {
    const query = matchMedia("(min-width: 1051px)");
    const close = () => {
      if (!query.matches) return;
      nextAction.current = null;
      release(false);
      onOpenChange(false);
    };
    query.addEventListener("change", close);
    return () => {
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
        aria-label="Open menu"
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
        onClick={(event) => {
          if (event.target === event.currentTarget) dismiss();
        }}
      >
        <div ref={scrim} className={styles.sheetScrim} aria-hidden="true" />
        <div ref={panel} className={styles.sheetPanel}>
          <div className={styles.sheetHeader}>
            <span className={styles.sheetBrand} translate="no">
              <Logo size={64} title="" tone="light" />
              <span>watermelon web</span>
            </span>
            <button
              type="button"
              className={styles.closeButton}
              onClick={dismiss}
              aria-label="Close menu"
            >
              <span
                className={`${styles.menuGlyph} ${styles.closeGlyph}`}
                aria-hidden="true"
              >
                <i />
                <i />
              </span>
            </button>
          </div>
          <nav aria-label="Mobile navigation" className={styles.sheetLinks}>
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) => navigate(event, item.href)}
              >
                <span data-menu-item>{item.label}</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <Link
            href={ctaHref}
            className={styles.sheetCta}
            onClick={(event) => navigate(event, ctaHref)}
            data-menu-item
          >
            {ctaLabel}
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <div className={styles.sheetFoot}>
            <span>
              South Africa.
              <br />
              Working anywhere.
            </span>
            <a href={siteContent.contact.emailHref}>
              Email me <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
