"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { Logo } from "@/components/logo";
import { SiteHeaderMenu } from "@/components/site-header-menu";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

const ease = [0.16, 1, 0.3, 1] as const;

/** Frosted blur pill nav — always visible. */
export function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const navigation = siteContent.navigation.map((item) => ({
    label: item.label,
    href: item.href,
  }));
  const ctaHref = siteContent.contact.buyNowHref;
  const ctaIsMailto = ctaHref.startsWith("mailto:");

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    let ticking = false;

    function update() {
      setScrolled(window.scrollY > 12);
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const CtaTag = ctaIsMailto ? "a" : Link;

  return (
    <header className={[styles.header, scrolled ? styles.headerScrolled : "", menuOpen ? styles.headerMenuOpen : ""].filter(Boolean).join(" ")}>
      <AnimatePresence>
        {menuOpen ? (
          <motion.button
            key="nav-scrim"
            type="button"
            className={styles.scrim}
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            initial={reduce ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduce ? { duration: 0.12 } : { duration: 0.35, ease }}
          />
        ) : null}
      </AnimatePresence>

      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="Watermelon Web home">
          <span className={styles.mark}>
            <Logo size={42} title="" priority />
          </span>
          <span className={styles.brandText}>Watermelon Web</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <CtaTag className={styles.cta} href={ctaHref}>
          {siteContent.contact.buyNowLabel}
          <span className={styles.ctaIcon}>
            <ArrowUpRight aria-hidden="true" />
          </span>
        </CtaTag>

        <SiteHeaderMenu
          navigation={navigation}
          ctaHref={ctaHref}
          ctaLabel={siteContent.contact.buyNowLabel}
          open={menuOpen}
          onOpenChange={setMenuOpen}
        />
      </div>
    </header>
  );
}
