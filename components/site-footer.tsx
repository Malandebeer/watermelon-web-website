import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { FooterArtwork } from "@/components/footer-artwork";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";
import { ShaderBackground } from "@/components/ui/poba-shade";
import shaderStyles from "@/components/ui/poba-shade.module.css";
import styles from "./site-footer.module.css";

export function SiteFooter({
  afterContact = false,
  showShader = false,
}: {
  afterContact?: boolean;
  showShader?: boolean;
}) {
  return (
    <footer
      id="site-footer"
      className={`${styles.footer}${afterContact ? ` ${styles.afterContact}` : ""}`}
    >
      <FooterArtwork />
      <div
        id="footer-links"
        className={showShader ? `${styles.navigation} ${shaderStyles.surface}` : styles.navigation}
      >
        {showShader ? <ShaderBackground palette="sage" /> : null}
        <div className={styles.inner}>
          <div className={styles.top}>
            <div className={styles.studio}>
              <Link
                href="/"
                className={styles.brand}
                aria-label="Watermelon Web home"
                translate="no"
              >
                <Logo size={72} title="" flush />
                <span>watermelon web</span>
              </Link>
              <p>
                Independent web design and development.
                <br />
                Based in Riversdale, South Africa.
              </p>
            </div>
            <nav aria-label="Footer navigation">
              <Link href="/work">Work & case studies</Link>
              <Link href="/services">Services</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/about">About</Link>
              <Link href="/products/new-website-build">Website design</Link>
              <Link href="/products/upgrade-existing-site">Website redesign</Link>
              <Link href="/products/custom-web-apps">Custom web apps</Link>
              <Link href="/start-project">Start a project</Link>
              <a href={siteContent.paymentHref}>
                Pay <ArrowUpRight aria-hidden="true" />
              </a>
              <a href={siteContent.contact.emailHref}>
                Email me <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/malan_debeer?obrf=OHlvNW52OWRvNGV5&amp;utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram: @malan_debeer (opens in a new tab)"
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
                @malan_debeer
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
          </div>
          <div className={styles.paymentBanner}>
            <a href="https://stitch.money/express">
              <span>Payments powered by</span>
              <picture>
                <source
                  media="(prefers-color-scheme: dark)"
                  srcSet="/brand/stitch-wordmark-paper.svg"
                />
                <Image
                  src="/brand/stitch-wordmark-ink.svg"
                  alt="Stitch"
                  width={184}
                  height={35}
                  loading="eager"
                  unoptimized
                />
              </picture>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
