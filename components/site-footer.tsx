import Link from "next/link";
import { Logo } from "@/components/logo";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <Link
              href="/"
              className={styles.brand}
              aria-label="Watermelon Web home"
              translate="no"
            >
              <Logo size={96} title="" tone="light" />
              <span>watermelon web</span>
            </Link>
            <p>
              Independent web design and development.
              <br />
              Based in South Africa.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <Link href="/#work">Work</Link>
            <Link href="/#services">Services</Link>
            <Link href="/about">Studio</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/start-project">Start a project</Link>
            <a href={siteContent.contact.emailHref}>
              Email me <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              href="https://www.instagram.com/watermelon.web/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram: @watermelon.web (opens in a new tab)"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              @watermelon.web
            </a>
          </nav>
        </div>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Watermelon Web</span>
          <nav aria-label="Legal">
            {legalPages.map((page) => (
              <Link key={page.href} href={page.href}>
                {page.label}
              </Link>
            ))}
            <Link href="/support">Support my work</Link>
          </nav>
        </div>
        <div className={styles.credits}>
          <a
            href={siteContent.footer.sister.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Our sister brand: Watermelon Live Audio
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <a
            href="https://unsplash.com/photos/YPUSlssQHEA"
            target="_blank"
            rel="noopener noreferrer"
          >
            Coastal photograph by Bernd Dittrich
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
