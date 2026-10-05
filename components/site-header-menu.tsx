"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

type NavigationItem = { readonly label: string; readonly href: string };

const iconSpring = { type: "spring" as const, stiffness: 560, damping: 38, mass: 0.65 };
const LINE = 4;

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
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const instant = reduce ? { duration: 0 } : undefined;
  const { contact } = siteContent;

  useEffect(() => {
    if (!open) return;
    rootRef.current?.querySelector<HTMLAnchorElement>("nav a")?.focus({ preventScroll: true });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onOpenChange(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  return (
    <div className={styles.mobileRoot} ref={rootRef}>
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

      {/* Always mounted so the open and close can both run in CSS. */}
      <nav
        id={menuId}
        className={styles.sheet}
        aria-label="Mobile navigation"
        data-open={open || undefined}
        inert={!open}
      >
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
                <span className={styles.sheetLabel}>{item.label}</span>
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
            {contact.email}
          </a>
        </div>
      </nav>
    </div>
  );
}
