import type { ReactNode } from "react";
import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.mjs";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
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

export function LegalPage({
  title,
  eyebrow,
  description,
  path,
  heading,
  children,
}: LegalPageProps) {
  return (
    <div className={styles.page}>
      <main id="main">
        <header className={styles.hero}>
          <div className={styles.shell}>
            <div className={styles.heroInner}>
              <p className={styles.label}>{eyebrow}</p>
              <h1>{heading ?? title}</h1>
              <span className={styles.updated}>Last updated · {legalConfig.lastUpdated}</span>
              <p className={styles.lede}>{description}</p>
              <aside className={styles.note} aria-label="Important legal note">
                <p className={styles.label}>Plain-language note</p>
                <p>
                  This page explains Watermelon Web’s standard business terms in plain language. It does not
                  limit any rights you may have under South African law.
                </p>
                <p>
                  Watermelon Web currently operates as a sole proprietorship. Formal business
                  registration is planned for a later stage, and these policies will be updated when
                  that registration is complete.
                </p>
              </aside>
            </div>
          </div>
        </header>

        <div className={styles.shell}>
          <div className={styles.layout}>
            <nav className={styles.nav} aria-label="Legal pages">
              <p className={styles.label}>Policies</p>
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
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </nav>

            <article className={styles.article}>{children}</article>
          </div>
        </div>

        <section className={styles.final} aria-labelledby="legal-cta-title">
          <p className={styles.label}>Need clarity?</p>
          <h2 id="legal-cta-title">
            Questions about
            <br />
            <em>these terms?</em>
          </h2>
          <p>If anything here is unclear, write to me and I’ll walk you through it.</p>
          <div className={styles.actions}>
            <a className={styles.button} href={legalConfig.contactEmailHref}>
              Email Watermelon Web
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <Link className={styles.textLink} href={siteContent.contact.projectStartHref}>
              Start a project
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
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
