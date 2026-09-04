"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import styles from "./site-header.module.css";

type NavigationItem = { label: string; href: string };

const iconSpring = { type: "spring" as const, stiffness: 560, damping: 38, mass: 0.65 };
const panelSpring = { type: "spring" as const, stiffness: 280, damping: 30, mass: 0.82 };
const itemSpring = (index: number) => ({
  type: "spring" as const,
  stiffness: 360,
  damping: 28,
  mass: 0.7,
  delay: 0.05 + index * 0.05,
});

const LINE = 5.5;

export function SiteHeaderMenu({
  navigation,
  ctaHref,
  ctaLabel = "Contact Me",
  open,
  onOpenChange,
}: {
  navigation: NavigationItem[];
  ctaHref: string;
  ctaLabel?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const reduce = useReducedMotion();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isMailto = ctaHref.startsWith("mailto:");
  const instant = reduce ? { duration: 0 } : undefined;

  useEffect(() => {
    if (!open) return;

    const firstLink = rootRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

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
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        whileTap={reduce ? undefined : { scale: 0.92 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 32 }}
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
            animate={open ? { opacity: 0, scaleX: 0.35 } : { opacity: 1, scaleX: 1 }}
            transition={instant ?? { duration: 0.18, ease: [0.4, 0, 1, 1] }}
          />
          <motion.span
            className={styles.menuIconLine}
            initial={false}
            animate={open ? { y: 0, rotate: -45 } : { y: LINE, rotate: 0 }}
            transition={instant ?? iconSpring}
          />
        </span>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id={menuId}
            className={styles.mobileNav}
            aria-label="Mobile navigation"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.985 }}
            transition={reduce ? { duration: 0.14 } : panelSpring}
            style={{ transformOrigin: "100% 0%" }}
          >
            {navigation.map((item, index) => (
              <motion.div
                key={item.href}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduce ? { duration: 0 } : itemSpring(index)}
              >
                <Link href={item.href} onClick={() => onOpenChange(false)}>
                  <span>{item.label}</span>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : itemSpring(navigation.length)}
            >
              {isMailto ? (
                <a className={styles.mobileCta} href={ctaHref} onClick={() => onOpenChange(false)}>
                  {ctaLabel} <ArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <Link className={styles.mobileCta} href={ctaHref} onClick={() => onOpenChange(false)}>
                  {ctaLabel} <ArrowUpRight aria-hidden="true" />
                </Link>
              )}
            </motion.div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
