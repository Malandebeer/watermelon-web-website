import type { ReactNode } from "react";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { legalConfig, legalPages } from "@/data/legal";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import styles from "@/app/legal.module.css";

type LegalPageProps = {
  title: string;
  eyebrow: string;
  description: string;
  path: string;
  children: ReactNode;
};

export function LegalPage({ title, eyebrow, description, path, children }: LegalPageProps) {
  return (
    <>
      <main id="main" className={styles.page}>
        <header className={styles.hero}>
          <div className="shell">
            <p className={styles.kicker}>{eyebrow}</p>
            <h1>{title}</h1>
            <p className={styles.updated}>Last updated: {legalConfig.lastUpdated}</p>
            <p className={styles.intro}>{description}</p>
            <aside className={styles.notice} aria-label="Important legal note">
              <span>Plain-language note</span>
              <p>
                This page is written to explain our standard business terms in plain language. It
                does not limit any rights you may have under South African law.
              </p>
            </aside>
          </div>
        </header>

        <div className={`shell ${styles.contentGrid}`}>
          <nav className={styles.policyNav} aria-label="Legal pages">
            <p>Policies</p>
            <ul>
              {legalPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} aria-current={page.href === path ? "page" : undefined}>
                    {page.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <article className={styles.article}>{children}</article>
        </div>

        <section className={styles.cta}>
          <div className={`shell ${styles.ctaInner}`}>
            <div>
              <p className={styles.kicker}>Need clarity?</p>
              <h2>Questions about these terms?</h2>
            </div>
            <a className={styles.button} href={legalConfig.contactEmailHref}>
              Email Watermelon Web
            </a>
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
    </>
  );
}

export function LegalSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.section}>
      <h2>{title}</h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

