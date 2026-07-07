import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { siteContent } from "@/data/site";
import styles from "./minimal.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <main id="main" className={styles.page}>
        <section className={`${styles.pageHero} ${styles.pageHeroCompact}`}>
          <div className="shell">
            <p className={styles.kicker}>404</p>
            <h1>This page doesn&apos;t exist.</h1>
            <p>
              The link may have moved, or the page was retired. Head back to the home
              page or get in touch if you were looking for something specific.
            </p>
            <div className={styles.actions}>
              <Link href="/" className={`${styles.button} ${styles.buttonDark}`}>
                Back home
              </Link>
              <Link href={siteContent.contact.projectStartHref} className={styles.button}>
                Start a project
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}