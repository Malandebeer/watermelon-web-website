"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { SliceGradient } from "@/components/fx/slice-gradient";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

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
  const reduce = useReducedMotion();
  const menuId = useId();
  const sheetRef = useRef<HTMLElement>(null);
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const [phase, setPhase] = useState<SheetPhase>("closed");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const instant = reduce ? { duration: 0 } : undefined;
  const { contact } = siteContent;

  const live = phase !== "closed";
  const interactive = phase === "open";

  useEffect(() => {
    if (open) {
      setPhase("open");
      return;
    }
    setPhase((current) => (current === "closed" ? "closed" : "closing"));
  }, [open]);

  useEffect(() => {
    if (phase !== "closing") return;
    const timer = window.setTimeout(() => setPhase("closed"), reduce ? 0 : SHEET_CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [phase, reduce]);

  // Hold scroll lock through the close fade so the page doesn’t jump under the veil.
  useEffect(() => {
    if (!live) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [live]);

  useEffect(() => {
    if (!interactive) return;
    sheetRef.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onOpenChange(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [interactive, onOpenChange]);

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
            <nav
              ref={sheetRef}
              id={menuId}
              className={styles.sheet}
              aria-label="Mobile navigation"
              data-phase={phase}
              inert={!interactive}
            >
              <div className={styles.sheetBg} aria-hidden="true">
                {live ? <SliceGradient className={styles.sheetCanvas} seed={2} /> : null}
              </div>

              <div className={styles.sheetLinks}>
                {navigation.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={styles.sheetLink}
                    style={{ "--i": index } as CSSProperties}
                    onClick={() => onOpenChange(false)}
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
            </nav>,
            document.body,
          )
        : null}
    </div>
  );
}
