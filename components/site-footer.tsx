import Link from "next/link";
import { FooterWordmark } from "@/components/fx/footer-wordmark";
import { Logo } from "@/components/logo";
import { legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";
import styles from "@/components/site-footer.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { contact, footer } = siteContent;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.lead}>
            <Link href="/" className={styles.brand} aria-label="Watermelon Web home">
              <Logo size={44} title="" />
              <span translate="no">Watermelon Web</span>
            </Link>
            <p>{footer.blurb}</p>
            <a
              className={styles.sister}
              href={footer.sister.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Sister brand: <span translate="no">{footer.sister.name}</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>

          <nav className={styles.col} aria-label="Studio">
            <h2>Studio</h2>
            <Link href="/#services">Services</Link>
            <Link href="/#work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/support">Support</Link>
          </nav>

          <div className={styles.col}>
            <h2>Contact</h2>
            <Link href={contact.projectStartHref}>{contact.buyNowLabel}</Link>
            <a href={contact.emailHref}>Email me</a>
          </div>

          <nav className={styles.col} aria-label="Legal">
            <h2>Legal</h2>
            {legalPages.map((page) => (
              <Link key={page.href} href={page.href}>
                {page.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {year} Watermelon Web</span>
          <span>{footer.note}</span>
        </div>
      </div>
      <div className={styles.wordmark}>
        <FooterWordmark text="Watermelon" />
      </div>
    </footer>
  );
}
