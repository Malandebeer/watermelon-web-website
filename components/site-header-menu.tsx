"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import styles from "./site-header.module.css";

type NavigationItem = { label: string; href: string };

const ease = [0.16, 1, 0.3, 1] as const;

const panelTransition = {
  duration: 0.52,
  ease,
};

const itemTransition = {
  duration: 0.42,
  ease,
};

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
        whileTap={reduce ? undefined : { scale: 0.9 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      >
        <span className={styles.menuIcon} aria-hidden="true">
          <motion.span
            className={styles.menuIconLine}
            animate={open ? { rotate: 45, y: 4.5 } : { rotate: 0, y: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.36, ease }}
          />
          <motion.span
            className={styles.menuIconLine}
            animate={open ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 0.22, ease }}
          />
          <motion.span
            className={styles.menuIconLine}
            animate={open ? { rotate: -45, y: -4.5 } : { rotate: 0, y: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.36, ease }}
          />
        </span>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id={menuId}
            className={styles.mobileNav}
            aria-label="Mobile navigation"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -14, scale: 0.92, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.96, filter: "blur(8px)" }}
            transition={reduce ? { duration: 0.12 } : panelTransition}
            style={{ transformOrigin: "calc(100% - 21px) 0%" }}
          >
            {navigation.map((item, index) => (
              <motion.div
                key={item.href}
                initial={reduce ? false : { opacity: 0, y: 14, x: 8 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: 6 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { ...itemTransition, delay: 0.07 + index * 0.055 }
                }
              >
                <Link href={item.href} onClick={() => onOpenChange(false)}>
                  <span>{item.label}</span>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: 8 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { ...itemTransition, delay: 0.07 + navigation.length * 0.055 }
              }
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
