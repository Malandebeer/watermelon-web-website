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
import { gsap, motion, useGSAP } from "@/lib/motion";
import { Logo } from "@/components/logo";
import { useRouter } from "next/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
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
      trigger.current.focus({ preventScroll: true });
  }, []);

  useGSAP(
    () => {
      const sheet = dialog.current;
      const card = panel.current;
      const veil = scrim.current;
      if (!sheet || !card || !veil) return;
      const preference = matchMedia(motion.query);
      const items = card.querySelectorAll("[data-menu-item]");
      animation.current?.kill();

      if (open) {
        const alreadyOpen = sheet.open;
        if (!alreadyOpen) {
          savedOverflow.current = document.body.style.overflow;
          sheet.showModal();
          document.body.style.overflow = "hidden";
        }
        sheet.dataset.state = preference.matches ? "opening" : "open";
        if (!preference.matches) {
          gsap.set([card, veil, ...items], { clearProps: "transform,opacity" });
          return;
        }
        if (!alreadyOpen) {
          gsap.set(card, { opacity: 0, y: -8 });
          gsap.set(veil, { opacity: 0 });
          gsap.set(items, { opacity: 0.6, y: 6 });
        }
        animation.current = gsap
          .timeline({
            defaults: { ease: motion.enter },
            onComplete: () => {
              sheet.dataset.state = "open";
            },
          })
          .to(veil, { opacity: 1, duration: 0.18 }, 0)
          .to(card, { opacity: 1, y: 0, duration: 0.28 }, 0)
          .to(
            items,
            { opacity: 1, y: 0, duration: 0.2, stagger: { amount: 0.06 } },
            0.02,
          );
      } else if (sheet.open) {
        const finish = () => {
          const action = nextAction.current;
          nextAction.current = null;
          release(!action);
          if (action) requestAnimationFrame(action);
        };
        sheet.dataset.state = "closing";
        if (!preference.matches) {
          finish();
          return;
        }
        animation.current = gsap
          .timeline({ onComplete: finish })
          .to(card, { opacity: 0, y: -6, duration: 0.18, ease: motion.exit }, 0)
          .to(veil, { opacity: 0, duration: 0.18, ease: "none" }, 0);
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
              </Link>
            ))}
            <a href={siteContent.paymentHref}>
              <span data-menu-item>Pay</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
          <Link
            href={ctaHref}
            className={styles.sheetCta}
            onClick={(event) => navigate(event, ctaHref)}
            data-menu-item
          >
            {ctaLabel}
            <ArrowRight aria-hidden="true" />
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
