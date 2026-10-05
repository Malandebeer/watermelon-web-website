import Link from "next/link";
import { FooterWordmark } from "@/components/fx/footer-wordmark";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { CopyEmail } from "@/components/fx/copy-email";
import { Logo } from "@/components/logo";
import { SliceBand } from "@/components/ui/primitives";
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
            <p className={styles.statement}>{footer.blurb}</p>
            <div className={styles.mail}>
              <a href={contact.emailHref} translate="no">
                {contact.email}
              </a>
              <CopyEmail email={contact.email} />
            </div>
            <a
              className={styles.sister}
              href={footer.sister.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Sister brand: <span translate="no">{footer.sister.name}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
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
      <div className={styles.stage}>
        <SliceBand className={styles.floor} height="calc(var(--wm) * 0.82 + var(--slant) + 40px)" seed={3} />
        <div className={styles.wordmark}>
          <FooterWordmark text="Watermelon" />
        </div>
      </div>
    </footer>
  );
}
