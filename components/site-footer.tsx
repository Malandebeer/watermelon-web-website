import Link from "next/link";
import { FooterWordmark } from "@/components/fx/footer-wordmark";
import { LocalTime } from "@/components/fx/local-time";
import { legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";
import styles from "@/components/site-footer.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { contact, footer } = siteContent;

  return (
    <footer className={styles.footer}>
      <div className={styles.shellWide}>
        <div className={styles.footerGrid}>
          <div className={styles.footerLead}>
            <p>
              Watermelon <em>Web</em>
            </p>
            <span>{footer.blurb}</span>
          </div>

          <nav className={styles.footerCol} aria-label="Studio">
            <p className={styles.footerLabel}>Studio</p>
            <Link href="/#services">Services</Link>
            <Link href="/#work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/support">Support</Link>
          </nav>

          <div className={styles.footerCol}>
            <p className={styles.footerLabel}>Contact</p>
            <Link href={contact.projectStartHref}>Start a project</Link>
            <a href={contact.emailHref}>{contact.email}</a>
          </div>

          <div className={styles.footerCol}>
            <p className={styles.footerLabel}>Legal</p>
            {legalPages.map((page) => (
              <Link key={page.href} href={page.href}>
                {page.label}
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© {year} Watermelon Web</span>
          <LocalTime />
          <span>{footer.note}</span>
        </div>
      </div>
      <div className={styles.wordmarkWrap}>
        <FooterWordmark text="Watermelon" />
      </div>
    </footer>
  );
}

