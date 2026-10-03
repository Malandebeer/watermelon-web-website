"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

type NavigationItem = { label: string; href: string };

const iconSpring = { type: "spring" as const, stiffness: 560, damping: 38, mass: 0.65 };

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
  const { contact } = siteContent;

  useEffect(() => {
    if (!open) return;

    const firstLink = rootRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus({ preventScroll: true });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onOpenChange(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  const cta = (
    <>
      <span>{ctaLabel}</span>
      <ArrowUpRight aria-hidden="true" />
    </>
  );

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

      {/* Always mounted so the reveal and the close can both run in CSS. */}
      <nav
        id={menuId}
        className={styles.mobileNav}
        aria-label="Mobile navigation"
        data-open={open || undefined}
        inert={!open}
      >
        <div className={styles.mobileLinks}>
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              style={{ "--i": index } as CSSProperties}
              onClick={() => onOpenChange(false)}
            >
              <span className={styles.mobileWord}>
                <span className={styles.mobileMask}>
                  <span className={styles.mobileLabel}>{item.label}</span>
                </span>
              </span>
              <ArrowUpRight className={styles.mobileArrow} aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div className={styles.mobileArt} style={{ "--i": navigation.length } as CSSProperties} aria-hidden="true">
          <Image src="/icons/melon-slice.svg" width={64} height={38} alt="" unoptimized />
        </div>

        <div className={styles.mobileFoot} style={{ "--i": navigation.length } as CSSProperties}>
          {isMailto ? (
            <a className={styles.mobileCta} href={ctaHref} onClick={() => onOpenChange(false)}>
              {cta}
            </a>
          ) : (
            <Link className={styles.mobileCta} href={ctaHref} onClick={() => onOpenChange(false)}>
              {cta}
            </Link>
          )}
          <div className={styles.mobileMeta}>
            <a className={styles.mobileMail} href={contact.emailHref} onClick={() => onOpenChange(false)}>
              {contact.email}
            </a>
            <span>Based in South Africa</span>
          </div>
        </div>
      </nav>
    </div>
  );
}
