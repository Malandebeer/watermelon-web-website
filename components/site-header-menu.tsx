"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import X from "lucide-react/dist/esm/icons/x.mjs";
import { Logo } from "@/components/logo";
import { SliceGradient } from "@/components/fx/slice-gradient";
import { siteContent } from "@/data/site";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion-preference";
import styles from "./site-header.module.css";
import { navigateToSection } from "@/lib/navigation-scroll";

type NavigationItem = { readonly label: string; readonly href: string };
type SheetPhase = "closed" | "open" | "closing";

/** Snappy X morph — Linear-tight, almost no overshoot. */
const iconSpring = { type: "spring" as const, stiffness: 520, damping: 36, mass: 0.55 };
const LINE = 4;
/** Must match `--sheet-close` in the stylesheet. */
const SHEET_CLOSE_MS = 380;
const subscribeNever = () => () => {};

export function SiteHeaderMenu({
  navigation,
  ctaHref,
  ctaLabel,
  open,
  onOpenChange,
}: {
  navigation: readonly NavigationItem[];
  ctaHref: string;
  ctaLabel: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const reduce = useReducedMotionPreference();
  const menuId = useId();
  const sheetRef = useRef<HTMLDialogElement>(null);
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const [present, setPresent] = useState(open);
  // Retain the modal through its close animation, including interrupted exits.
  if (open && !present) setPresent(true);
  const phase: SheetPhase = open ? "open" : present ? "closing" : "closed";
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const instant = reduce ? { duration: 0 } : undefined;
  const { contact } = siteContent;

  const live = phase !== "closed";
  const interactive = phase === "open";

  useEffect(() => {
    if (phase !== "closing") return;
    const timer = window.setTimeout(() => setPresent(false), reduce ? 0 : SHEET_CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [phase, reduce]);

  // One owner keeps the modal and its scroll lock alive through the exit fade.
  useEffect(() => {
    if (!live) return;
    const sheet = sheetRef.current;
    if (!sheet) return;
    const toggle = buttonRef.current;
    const previous = document.body.style.overflow;
    sheet.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      sheet.close();
      if (toggle?.getClientRects().length) {
        toggle.focus({ preventScroll: true });
      }
    };
  }, [live]);

  useEffect(() => {
    if (!interactive) return;
    closeButtonRef.current?.focus({ preventScroll: true });
  }, [interactive]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)");
    function closeOnDesktop() {
      if (desktop.matches) onOpenChange(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [onOpenChange]);

  return (
    <div className={styles.mobileRoot}>
      <motion.button
        ref={buttonRef}
        className={styles.menuButton}
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-controls={menuId}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        whileTap={reduce ? undefined : { scale: 0.92 }}
      >
        <span className={styles.menuIcon} aria-hidden="true">
          <motion.span
            className={styles.menuIconLine}
            initial={false}
            animate={open ? { y: 0, rotate: 45 } : { y: -LINE, rotate: 0 }}
            transition={instant ?? iconSpring}
          />
          <motion.span
            className={styles.menuIconLine}
            initial={false}
            animate={open ? { y: 0, rotate: -45 } : { y: LINE, rotate: 0 }}
            transition={instant ?? iconSpring}
          />
        </span>
      </motion.button>

      {/* Portalled so the header's backdrop-filter can't trap it; always mounted so open and close both animate. */}
      {mounted
        ? createPortal(
            <dialog
              ref={sheetRef}
              id={menuId}
              className={styles.sheet}
              aria-label="Site menu"
              data-phase={phase}
              onCancel={(event) => {
                event.preventDefault();
                onOpenChange(false);
              }}
            >
              <div className={styles.sheetBg} aria-hidden="true">
                {live ? <SliceGradient className={styles.sheetCanvas} seed={2} /> : null}
              </div>

              <div className={styles.sheetHeader}>
                <Link href="/" className={styles.brand} aria-label="Watermelon Web home" onClick={(event) => { navigateToSection(event, "/", reduce ? 0 : SHEET_CLOSE_MS, () => router.push("/")); onOpenChange(false); }}>
                  <Logo size={40} title="" />
                  <span translate="no">Watermelon Web</span>
                </Link>
                <button ref={closeButtonRef} type="button" className={styles.menuButton} aria-label="Close menu" onClick={() => onOpenChange(false)}>
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <nav className={styles.sheetContent} aria-label="Mobile navigation" inert={!interactive}>
                <div className={styles.sheetLinks}>
                  {navigation.map((item, index) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={styles.sheetLink}
                      style={{ "--i": index } as CSSProperties}
                      onClick={(event) => {
                        navigateToSection(event, item.href, reduce ? 0 : SHEET_CLOSE_MS);
                        onOpenChange(false);
                      }}
                    >
                      <span className={styles.sheetMask}>
                        <span className={styles.sheetLabel}>
                          {item.label}
                          <ArrowUpRight aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>

                <div className={styles.sheetFoot} style={{ "--i": navigation.length } as CSSProperties}>
                  <Link className={styles.sheetCta} href={ctaHref} onClick={() => onOpenChange(false)}>
                    {ctaLabel}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                  <a className={styles.sheetMail} href={contact.emailHref} onClick={() => onOpenChange(false)}>
                    {contact.emailLabel}
                  </a>
                </div>
              </nav>
            </dialog>,
            document.body,
          )
        : null}
    </div>
  );
}
