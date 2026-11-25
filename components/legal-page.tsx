import { Children, isValidElement, type ReactNode } from "react";
import Link from "next/link";
import { LegalContents } from "@/components/legal-contents";
import { MotionDetails } from "@/components/motion-details";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/primitives";
import { legalConfig, legalPages } from "@/data/legal";
import { siteContent } from "@/data/site";
import { absoluteUrl, getWebPageStructuredData } from "@/data/structured-data";
import styles from "@/app/legal.module.css";

type KeyPoint = { label: string; text: string };

type LegalPageProps = {
  title: string;
  eyebrow: string;
  description: string;
  path: (typeof legalPages)[number]["href"];
  heading?: ReactNode;
  /** Optional orientation strip shown before the clauses. */
  keyPoints?: readonly KeyPoint[];
  children: ReactNode;
};

type SectionProps = {
  id: string;
  title: string;
  important?: boolean;
};

/** "14. Limitation of liability" becomes a number and a title. */
function splitTitle(title: string) {
  const match = /^(\d+)\.\s+(.*)$/.exec(title);
  return match ? { number: match[1], text: match[2] } : { number: undefined, text: title };
}

/** Policy page with a sticky contents list and a readable article. */
export function LegalPage({
  title,
  description,
  path,
  heading,
  keyPoints,
  children,
}: LegalPageProps) {
  const policy = legalPages.find((page) => page.href === path);
  const sections = Children.toArray(children).flatMap((child) =>
    isValidElement<SectionProps>(child) && child.type === LegalSection
      ? [
          {
            id: child.props.id,
            important: Boolean(child.props.important),
            ...splitTitle(child.props.title),
          },
        ]
      : [],
  );
  const contents = sections.map(({ id, number, text }) => ({ id, number, title: text }));
  const hasImportant = sections.some((section) => section.important);

  return (
    <div className={styles.page}>
      <main id="main">
        <header className={styles.hero}>
          <div className={styles.shell}>
            <div className={styles.heroInner}>
              <h1>{heading ?? title}</h1>
              <div className={styles.heroAside}>
                <p className={styles.lede}>{description}</p>
                {policy && <p className={styles.updated}>Last updated {policy.lastUpdated}</p>}
              </div>
            </div>
            <nav className={styles.policies} aria-label="Legal pages">
              <ul>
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
            </nav>
          </div>
        </header>

        <div className={styles.shell}>
          {keyPoints && keyPoints.length > 0 && (
            <section className={styles.keyPoints} aria-label="Key points">
              <dl>
                {keyPoints.map((point) => (
                  <div key={point.label}>
                    <dt>{point.label}</dt>
                    <dd>{point.text}</dd>
                  </div>
                ))}
              </dl>
              <p>A quick orientation only. The full terms below are what apply.</p>
            </section>
          )}

          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <LegalContents items={contents} />
              <a className={styles.navMail} href={legalConfig.contactEmailHref}>
                Questions? Email us
              </a>
            </aside>

            <div className={styles.content}>
              <MotionDetails className={styles.contents}>
                <summary>On this page</summary>
                <nav aria-label="Sections on this page">
                  <ol>
                    {contents.map((section) => (
                      <li key={section.id}>
                        <a href={`#${section.id}`}>
                          {section.number ? `${section.number}. ` : ""}
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </MotionDetails>
              <aside className={styles.note} aria-label="Plain-language note">
                <h2>In plain language</h2>
                <p>
                  These are the terms that apply when you work with Watermelon Web. We have
                  written them in plain language, and they do not take away any rights you have
                  under South African law.
                </p>
                {hasImportant && (
                  <p>
                    Clauses marked “Important” cover what happens if something goes wrong, or what
                    you will and will not own, so please read them carefully.
                  </p>
                )}
                <p>
                  Watermelon Web currently operates as a sole proprietorship. If that changes, we
                  will update these policies.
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
              <p>If anything here is unclear, write to us and we will walk you through it.</p>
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
  important = false,
  children,
}: SectionProps & {
  headingAccessory?: ReactNode;
  children: ReactNode;
}) {
  const { number, text } = splitTitle(title);
  const heading = (
    <h2>
      {number && <span className={styles.num}>{number}.</span>}
      {text}
    </h2>
  );
  const flag = important ? <span className={styles.flag}>Important</span> : null;

  return (
    <section id={id} className={important ? `${styles.block} ${styles.important}` : styles.block}>
      {headingAccessory || flag ? (
        <div className={styles.blockHeading}>
          {heading}
          {flag}
          {headingAccessory}
        </div>
      ) : (
        heading
      )}
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}
