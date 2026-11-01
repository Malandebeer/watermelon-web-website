"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { SiteHeaderMenu } from "@/components/site-header-menu";
import { Logo } from "@/components/logo";
import { siteContent } from "@/data/site";
import { navigateToSection } from "@/lib/navigation-scroll";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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
          <Logo size={60} title="" className={styles.brandMark} />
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
              onClick={(event) => navigateToSection(event, item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/start-project" className={styles.projectLink}>
          Start a project <ArrowUpRight aria-hidden="true" />
        </Link>
        <SiteHeaderMenu
          navigation={siteContent.navigation}
          ctaHref="/start-project"
          ctaLabel="Start a project"
          open={menuOpen}
          onOpenChange={setMenuOpen}
        />
      </div>
    </header>
  );
}
