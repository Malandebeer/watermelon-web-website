"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { Logo } from "@/components/logo";
import { SiteHeaderMenu } from "@/components/site-header-menu";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";

/** Frosted blur pill nav — always visible. */
export function SiteHeader() {
  const navigation = siteContent.navigation.map((item) => ({
    label: item.label,
    href: item.href,
  }));

  const [scrolled, setScrolled] = useState(false);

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

  return (
    <header className={[styles.header, scrolled ? styles.headerScrolled : ""].filter(Boolean).join(" ")}>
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
