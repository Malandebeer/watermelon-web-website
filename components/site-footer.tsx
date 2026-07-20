import Link from "next/link";
import { legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";
import styles from "@/app/studio.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { contact, brand, footer } = siteContent;

  return (
    <footer className={styles.footer}>
      <div className={styles.shellWide}>
        <div className={styles.footerGrid}>
          <div className={styles.footerLead}>
            <p>
              Watermelon
              <br />
              <em>Web</em>
            </p>
            <span>{footer.blurb}</span>
          </div>

          <nav className={styles.footerCol} aria-label="Studio">
            <p className={styles.footerLabel}>Studio</p>
            <Link href="/services">Services</Link>
            <Link href="/#work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/support">Support</Link>
          </nav>

          <div className={styles.footerCol}>
            <p className={styles.footerLabel}>Contact</p>
            <Link href={contact.buyNowHref}>{contact.buyNowLabel}</Link>
            <a href={contact.emailHref}>{contact.email}</a>
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={contact.instagramHref} target="_blank" rel="noreferrer">
              {brand.instagramHandle}
            </a>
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
          <span>{footer.note}</span>
          <span>Grown with care · Built with intent</span>
        </div>
      </div>
    </footer>
  );
}
