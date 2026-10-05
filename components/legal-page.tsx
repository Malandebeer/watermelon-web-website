import type { ReactNode } from "react";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { Button, SliceBand } from "@/components/ui/primitives";
import { legalConfig, legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import styles from "@/app/legal.module.css";

type LegalPageProps = {
  title: string;
  eyebrow: string;
  description: string;
  path: string;
  heading?: ReactNode;
  children: ReactNode;
};

/** Docs-style policy page: short slice band, sticky policy switcher, readable article. */
export function LegalPage({ title, description, path, heading, children }: LegalPageProps) {
  return (
    <div className={styles.page}>
      <main id="main">
        <header className={styles.hero}>
          <SliceBand />
          <div className={styles.shell}>
            <div className={styles.heroInner}>
              <h1>{heading ?? title}</h1>
              <p className={styles.lede}>{description}</p>
              <p className={styles.updated}>Last updated {legalConfig.lastUpdated}</p>
            </div>
          </div>
        </header>

        <div className={styles.shell}>
          <div className={styles.layout}>
            <nav className={styles.nav} aria-label="Legal pages">
              <p className={styles.navTitle}>Policies</p>
              <ul className={styles.navList}>
                {legalPages.map((page) => {
                  const active = page.href === path;
                  return (
                    <li key={page.href}>
                      <Link href={page.href} aria-current={active ? "page" : undefined}>
                        {page.shortLabel}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <a className={styles.navMail} href={legalConfig.contactEmailHref}>
                Questions? Email me
              </a>
            </nav>

            <div className={styles.content}>
              <aside className={styles.note} aria-label="Plain-language note">
                <h2>Plain-language note</h2>
                <p>
                  This page explains Watermelon Web’s standard business terms in plain
                  language. It does not limit any rights you may have under South African law.
                </p>
                <p>
                  Watermelon Web currently operates as a sole proprietorship. Formal business
                  registration is planned for a later stage, and these policies will be updated
                  when that registration is complete.
                </p>
              </aside>
              <article className={styles.article}>{children}</article>
            </div>
          </div>
        </div>

        <section className={styles.final} aria-labelledby="legal-cta-title">
          <div className={styles.shell}>
            <div className={styles.finalInner}>
              <h2 id="legal-cta-title">Questions about these terms?</h2>
              <p>If anything here is unclear, write to me and I’ll walk you through it.</p>
              <div className={styles.actions}>
                <Button href={legalConfig.contactEmailHref} size="large">
                  Email Watermelon Web
                </Button>
                <Button href={siteContent.contact.projectStartHref} variant="secondary" size="large" icon={false}>
                  {siteContent.contact.buyNowLabel}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <JsonLd
        id={`watermelon-${path.slice(1).replaceAll("/", "-")}-structured-data`}
        data={getWebPageStructuredData({
          path,
          name: title,
          description,
          breadcrumbs: [
            { name: "Home", url: absoluteUrl("/") },
            { name: title, url: absoluteUrl(path) },
          ],
        })}
      />
      <SiteFooter />
    </div>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={styles.block}>
      <h2>{title}</h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}
