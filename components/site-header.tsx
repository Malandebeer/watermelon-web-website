"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import { SiteHeaderMenu } from "@/components/site-header-menu";
import { MobileAppsMenu } from "@/components/mobile-apps-menu";
import { Logo } from "@/components/logo";
import { siteContent } from "@/data/site";
import { navigateToSection } from "@/lib/navigation-scroll";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Arriving from another page with a section hash: align once the layout settles.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let frame = 0;
    const align = () => {
      const target = document.getElementById(id);
      if (!target) return;
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      window.scrollTo({
        top: window.scrollY + target.getBoundingClientRect().top - margin,
        behavior: "instant",
      });
    };
    document.fonts.ready.then(() => {
      frame = requestAnimationFrame(align);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.brand}
          aria-label="Watermelon Web home"
          onClick={(event) =>
            navigateToSection(event, "/", 0, () => router.push("/"))
          }
        >
          <Logo size={60} title="" className={styles.brandMark} flush />
          <span translate="no" className={styles.brandText}>
            watermelon web
          </span>
        </Link>
        <nav className={styles.nav} aria-label="Primary navigation">
          {siteContent.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={(event) => navigateToSection(event, item.href)}
            >
              {item.label}
            </Link>
          ))}
          <MobileAppsMenu />
        </nav>
        <div className={styles.actions}>
          <a href={siteContent.paymentHref} className={styles.payLink}>
            Pay
          </a>
          <Link href="/start-project" className={styles.projectLink}>
            Start a project <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <SiteHeaderMenu
          ctaHref="/start-project"
          ctaLabel="Start a project"
          open={menuOpen}
          onOpenChange={setMenuOpen}
        />
      </div>
    </header>
  );
}
