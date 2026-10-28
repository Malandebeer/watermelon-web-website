"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Logo } from "@/components/logo";
import { SiteHeaderMenu } from "@/components/site-header-menu";
import { siteContent } from "@/data/site";
import styles from "./site-header.module.css";
import { navigateToSection } from "@/lib/navigation-scroll";

/** 64px bar. Transparent over the slice band, frosted glass once the page moves. */
export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { navigation, contact } = siteContent;
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Functional update avoids stale closures thrashing React on every scroll tick.
  useMotionValueEvent(scrollY, "change", (value) => {
    const next = value > 8;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  // Pages can load mid-scroll (back/forward, anchors); read the position once painted.
  useEffect(() => {
    const id = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    return () => cancelAnimationFrame(id);
  }, []);

  const className = [styles.header, scrolled ? styles.scrolled : "", menuOpen ? styles.open : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={className}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="Watermelon Web home" onClick={(event) => navigateToSection(event, "/", 0, () => router.push("/"))}>
          <Logo size={40} title="" />
          <span className={styles.brandText} translate="no">
            Watermelon Web
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          {navigation.map((item) => {
            const active = !item.href.includes("#") && pathname === item.href;
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} onClick={(event) => navigateToSection(event, item.href)}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link className={styles.cta} href={contact.buyNowHref}>
          {contact.buyNowLabel}
        </Link>

        <SiteHeaderMenu
          navigation={navigation}
          ctaHref={contact.buyNowHref}
          ctaLabel={contact.buyNowLabel}
          open={menuOpen}
          onOpenChange={setMenuOpen}
        />
      </div>
    </header>
  );
}
