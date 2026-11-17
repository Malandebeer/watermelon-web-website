import { Children, isValidElement, type ReactNode } from "react";
import Link from "next/link";
import { MotionDetails } from "@/components/motion-details";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/primitives";
import { legalConfig, legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import styles from "@/app/legal.module.css";

type LegalPageProps = {
  title: string;
  eyebrow: string;
  description: string;
  path: (typeof legalPages)[number]["href"];
  heading?: ReactNode;
  children: ReactNode;
};

/** Policy page with a sticky policy switcher and readable article. */
export function LegalPage({ title, description, path, heading, children }: LegalPageProps) {
  const policy = legalPages.find((page) => page.href === path);
  const sections = Children.toArray(children).flatMap((child) =>
    isValidElement<{ id: string; title: string }>(child) && child.type === LegalSection
      ? [{ id: child.props.id, title: child.props.title }]
      : [],
  );
  return (
    <div className={styles.page}>
      <main id="main">
        <header className={styles.hero}>
          <div className={styles.shell}>
            <div className={styles.heroInner}>
              <h1>{heading ?? title}</h1>
              <p className={styles.lede}>{description}</p>
              {policy && <p className={styles.updated}>Last updated {policy.lastUpdated}</p>}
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
              <MotionDetails className={styles.contents}>
                <summary>On this page</summary>
                <nav aria-label="Sections on this page">
                  <ol>
                    {sections.map((section) => (
                      <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
                    ))}
                  </ol>
                </nav>
              </MotionDetails>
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
  headingAccessory,
  children,
}: {
  id: string;
  title: string;
  headingAccessory?: ReactNode;
  children: ReactNode;
}) {
  const heading = <h2>{title}</h2>;

  return (
    <section id={id} className={styles.block}>
      {headingAccessory ? (
        <div className={styles.blockHeading}>
          {heading}
          {headingAccessory}
        </div>
      ) : heading}
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}
