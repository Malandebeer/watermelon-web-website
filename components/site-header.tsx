"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { Logo } from "@/components/logo";
import { SiteHeaderMenu } from "@/components/site-header-menu";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

/**
 * Framer-style floating glass pill nav.
 * Visible at top + when scrolling up; hides when scrolling down.
 */
export function SiteHeader() {
  const navigation = siteContent.navigation.map((item) => ({
    label: item.label,
    href: item.href,
  }));

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const delta = y - lastY;
      const pastTop = y > 24;

      setScrolled(pastTop);

      // Always show near the top of the page.
      if (y < 48) {
        setHidden(false);
      } else if (delta > 6) {
        // Scrolling down → hide
        setHidden(true);
      } else if (delta < -6) {
        // Scrolling up → show
        setHidden(false);
      }

      lastY = y;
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

  return (
    <header
      className={[
        styles.header,
        hidden ? styles.headerHidden : "",
        scrolled ? styles.headerScrolled : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="Watermelon Web home">
          <span className={styles.mark}>
            <Logo size={42} light title="" />
          </span>
          <span className={styles.brandText}>Watermelon</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className={styles.cta} href={siteContent.contact.buyNowHref}>
          {siteContent.contact.buyNowLabel}
          <span className={styles.ctaIcon}>
            <ArrowUpRight aria-hidden="true" />
          </span>
        </Link>

        <SiteHeaderMenu
          navigation={navigation}
          ctaHref={siteContent.contact.buyNowHref}
          ctaLabel={siteContent.contact.buyNowLabel}
        />
      </div>
    </header>
  );
}
